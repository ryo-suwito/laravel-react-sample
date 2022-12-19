<?php

namespace App\Http\Requests\Objectives;

use Illuminate\Foundation\Http\FormRequest;

class UpdateObjectiveRequest extends FormRequest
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
            'objective' => 'string',
            'action' => 'string',
            'due_date' => 'date',
            'team' => 'boolean',
            'type' => 'string',
            'need_help' => 'boolean',
        ];
    }
}
