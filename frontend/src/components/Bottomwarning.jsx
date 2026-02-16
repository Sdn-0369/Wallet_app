import { Link } from "react-router-dom";

export function BottomWarning({ label, buttonText, to }) {
  return (
    <div className="flex justify-center py-2 text-sm">
      <div className="">
        {label}
      </div>
      <Link to={to} className=" underline pl-1 cursor-pointer">{buttonText}</Link>
    </div>
  )
}