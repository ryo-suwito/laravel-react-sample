import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import { Add } from "@mui/icons-material"
import { Button } from "@mui/material"
import route from "ziggy-js"

const AddMemberButton = () => {
  return (
    <Button
      onClick={() => Inertia.visit(route('teams.create'))}
      className="w-full bg-primary rounded-lg px-6 py-2.5 text-white hover:bg-primary"
      startIcon={<Add fontSize="small" />}
    >
      <div>{__('teams.add_member')}</div>
    </Button>
  )
}

export default AddMemberButton
