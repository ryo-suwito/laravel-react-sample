<?php

namespace App\Http\Requests;

use App\Enums\ReviewCycle;
use App\Enums\SalesPlanType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class UpdateSalesPlanRequest extends FormRequest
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
            'sales_template' => 'sometimes|integer',
            'review_cycle' => ['sometimes', new Enum(ReviewCycle::class)],
            'plan_type' => ['sometimes', new Enum(SalesPlanType::class)],
            'start_date' => 'sometimes|date:Y-m-d',
            'end_date' => 'sometimes|date:Y-m-d',
            'due_date' => 'sometimes|date:Y-m-d',
        ];
    }
}
