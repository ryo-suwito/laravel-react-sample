<?php

namespace App\Http\Requests;

use App\Enums\ReviewCycle;
use App\Enums\PlanType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class UpdatePlanRequest extends FormRequest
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
            'name' => 'sometimes|string',
            'template' => 'sometimes|integer',
            'review_cycle' => ['sometimes', new Enum(ReviewCycle::class)],
            'plan_type' => ['sometimes', new Enum(PlanType::class)],
            'start_date' => 'sometimes|date:Y-m-d',
            'end_date' => 'sometimes|date:Y-m-d',
            'due_date' => 'sometimes|date:Y-m-d',
        ];
    }
}
