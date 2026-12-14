import InnerPage, { metadata } from "../../api/games-tools/src/app/games/metrotrade/page";
import Arcade from "../Arcade";

export { metadata };

export default function Page() {
  return (
    <Arcade name="MetroTrade">
      <InnerPage />
    </Arcade>
  );
}
