import InnerPage, { metadata } from "../../api/games-tools/src/app/games/tetris/page";
import Arcade from "../Arcade";

export { metadata };

export default function Page() {
  return (
    <Arcade name="Tetris">
      <InnerPage />
    </Arcade>
  );
}
