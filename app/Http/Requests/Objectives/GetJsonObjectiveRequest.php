<?php

namespace App\Http\Requests\Objectives;

use Illuminate\Foundation\Http\FormRequest;

class GetJsonObjectiveRequest extends FormRequest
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
            'page' => 'integer|min:1',
            'per_page' => 'integer|min:1',
            'sort_by' => 'string|in:objective,action,due_date,team,type,need_help,created_at,updated_at',
            'sort_order' => 'string|in:asc,desc',
        ];
    }
}
