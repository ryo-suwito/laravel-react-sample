import { Inertia } from "@inertiajs/inertia"
import { Add } from "@mui/icons-material"
import { Button } from "@mui/material"
import route from "ziggy-js"

const AddMemberButton = () => {
  return (
    <Button
      onClick={() => Inertia.visit(route('teams.member.add'))}
      className="w-full bg-primary rounded-lg px-6 py-2.5 text-white hover:bg-primary"
      startIcon={<Add fontSize="small" />}
    >
      <div>{'Add Member'}</div>
    </Button>
  )
}

export default AddMemberButton
