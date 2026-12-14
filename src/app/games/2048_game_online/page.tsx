import InnerPage from "../../api/games-tools/src/app/games/2048_game_online/page";
import Arcade from "../Arcade";

export default function Page() {
  return (
    <Arcade name="2048">
      <InnerPage />
    </Arcade>
  );
}
