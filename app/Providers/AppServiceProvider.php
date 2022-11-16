<?php

namespace App\Providers;

use App\Http\Resources\SalesPlanResource;
use Illuminate\Http\Response;
use Illuminate\Routing\ResponseFactory;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        ResponseFactory::macro('created', function () {
            return $this->noContent(Response::HTTP_CREATED);
        });

        SalesPlanResource::withoutWrapping(); // remove data wrapper
    }
}
