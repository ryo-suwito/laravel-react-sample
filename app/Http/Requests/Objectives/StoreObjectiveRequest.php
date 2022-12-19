<?php

namespace App\Http\Requests\Objectives;

use Illuminate\Foundation\Http\FormRequest;

class StoreObjectiveRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'objective' => 'required|string',
            'action' => 'required|string',
            'due_date' => 'required|date',
            'team' => 'required|boolean',
            'type' => 'required|string',
            'need_help' => 'required|boolean',
        ];
    }
}
