<?php

namespace App\Http\Requests;

use App\Enums\ReviewCycle;
use App\Enums\PlanStatus;
use App\Enums\PlanType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class StorePlanRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'name' => 'required|string',
            'template' => 'required|integer',
            'review_cycle' => ['nullable', new Enum(ReviewCycle::class)],
            'plan_type' => ['required', new Enum(PlanType::class)],
            'start_date' => 'required|date:Y-m-d',
            'end_date' => 'required|date:Y-m-d',
            'due_date' => 'required|date:Y-m-d',
            'status' => ['nullable', new Enum(PlanStatus::class)],
        ];
    }
}
