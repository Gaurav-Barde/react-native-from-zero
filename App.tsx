import Chapter01 from "./chapters/chapter-01-core-components";
import Chapter02 from "./chapters/chapter-02-react-components";

export default function App() {
  const ACTIVE_CHAPTER: string = "CHAPTER_02";

  switch (ACTIVE_CHAPTER) {
    case "CHAPTER_01":
      return <Chapter01 />;

    case "CHAPTER_02":
      return <Chapter02 />;

    default:
      return null;
  }
}
