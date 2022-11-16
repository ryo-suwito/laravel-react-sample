<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class SalesPlanResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'tenant_id' => $this->tenant_id,
            'template_id' => $this->template_id,
            'review_cycle' => $this->review_cycle,
            'name' => $this->name,
            'plan_type' => $this->plan_type,
            'start_date' => $this->start_date?->format('M d, Y'),
            'end_date' => $this->end_date?->format('M d, Y'),
            'due_date' => $this->due_date?->format('M d, Y'),
            'completed_on' => $this->completed_on?->format('M d, Y'),
            'published_at' => $this->published_at?->format('M d, Y'),
        ];
    }
}
