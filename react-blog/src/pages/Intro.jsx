import Article from "./Article";
import Billboard from "../components/Billboard";
import { topX } from "../utils/treeUtils"

const topArticles = topX()

export default function Intro() {
  return (
    <>
      <Article filePath="/_Intro.md" info={false} />
      <div className="board">
        {Object.entries(topArticles).map(
          ([key, val]) => <Billboard key={key} section={key} latest={val}/>
          )}
      </div>
    </>
  )
}
