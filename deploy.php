<?php

namespace Deployer;

require 'recipe/laravel.php';
require 'contrib/cachetool.php';

// Config

set('repository', 'git@bitbucket.org:altern8/sales-management-toolbox.git');
set('branch', 'master');
// https://github.com/deployphp/deployer/issues/1448
// set('cachetool_args', '--cli');

add('shared_files', []);
add('shared_dirs', []);
add('writable_dirs', []);

// This deploy script must run locally or from a remote trusted machine in the future.
// It must not run on production as the build stage requires a lot of RAM.
// You need to add the following to your .ssh/config file:
// Get server ip address from laravel forge or google cloud console.
// Add your SSH key to the server via Laravel Forge dashboard.
// Host smt-prod
//   HostName {SERVER_IP_ADDRESS_OR_DOMAIN_NAME}
//   User forge
host('smt-prod')
    ->set('hostname', 'smt.3s.se')
    ->set('remote_user', 'forge')
    ->set('deploy_path', '/home/forge/sales_management_toolbox');

host('smt-staging')
    ->set('hostname', 'smt-staging.3s.se')
    ->set('remote_user', 'smt-staging')
    ->set('cachetool', '/var/run/php/php8.1-fpm-smt-staging.sock')
    ->set('deploy_path', '/home/smt-staging/staging');

// Hooks
task('local:install', function () {
    runLocally('git fetch && git checkout {{target}} && composer install && yarn install --frozen-lockfile');
})->once();

task('local:build', function () {
    runLocally('rm -rf public/build && yarn build');
})->once();

task('upload', function () {
    upload('public/build/', '{{release_path}}/public/build');
});

before('deploy', 'deploy:unlock');
before('deploy', 'local:build');
before('deploy', 'local:install');
after('deploy:update_code', 'upload');
after('deploy:failed', 'deploy:unlock');
// after('deploy:symlink', 'cachetool:clear:opcache');
