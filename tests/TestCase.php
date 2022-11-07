<?php

namespace Tests;

use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Database\Events\MigrationsEnded;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Support\Facades\Event;

abstract class TestCase extends BaseTestCase
{
    use CreatesApplication;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();

        Event::listen(MigrationsEnded::class, function () {
            $this->artisan('db:seed', ['--class' => RoleAndPermissionSeeder::class]);
            app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();
        });

        app(\Spatie\Permission\PermissionRegistrar::class)->registerPermissions();
    }
}
