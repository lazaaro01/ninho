import { Icon } from "../art";
import Clay from "./Clay";
import { artwork } from "./theme";

export default function Tile({
  icon,
  color,
  size = "h-11 w-11",
}: {
  icon: string;
  color: string;
  size?: string;
}) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-full ${color} ${size}`}>
      {artwork[icon] ? (
        <Clay art={artwork[icon]} fallback={<Icon name={icon} />} className="h-[68%] w-[68%]" />
      ) : (
        <Icon name={icon} />
      )}
    </span>
  );
}
