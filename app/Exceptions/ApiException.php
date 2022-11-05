<?php

namespace App\Exceptions;

use Exception;

class ApiException extends Exception
{
    public static function abort($message, $code = 400)
    {
        return new static($message, $code);
    }

    public static function error($message, $code = 500)
    {
        return new static($message, $code);
    }

    /**
     * Report the exception.
     *
     * @return bool|null
     */
    public function report()
    {
        return true;
    }

    /**
     * Render the exception into an HTTP response.
     *
     * @param \Illuminate\Http\Request $request
     *
     * @return \Illuminate\Http\Response
     */
    public function render($request)
    {
        return response()->json(['message' => config('system-text.error')], 500);
    }

    /*
     * Get the exception's context information.
     *
     * @return array
     */
    // public function context()
    // {
    //     return ['user'];
    // }
}
