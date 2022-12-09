<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class MemberResource extends JsonResource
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
            'name' => $this->name,
            'role' => $this->role_name,
            'line_manager' => $this->line_manager_name,
            'status' => $this->status ? 'Active' : 'Suspend',
            'activity_performance' => '55%',
            'sales_performance' => '75%',
            'last_activity' => '20 Dec, 2020',
            'next_activity' => '11 Jan, 2021',
        ];
    }
}
