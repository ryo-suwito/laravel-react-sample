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
    public function toArray($request, ?string $date_format = null)
    {
        $dt_format = $date_format ?? 'M d, Y';
        return [
            'id' => $this->id,
            'tenant_id' => $this->tenant_id,
            'template_id' => $this->template_id,
            'review_cycle' => $this->review_cycle,
            'name' => $this->name,
            'plan_type' => $this->plan_type,
            'start_date' => $this->start_date?->format($dt_format),
            'end_date' => $this->end_date?->format($dt_format),
            'due_date' => $this->due_date?->format($dt_format),
            'completed_on' => $this->completed_on?->format($dt_format),
            'published_at' => $this->published_at?->format($dt_format),
        ];
    }
}
