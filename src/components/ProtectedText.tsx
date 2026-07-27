type ProtectedTextProps = {
  children: string;
};

const protectedTextSource = [
  "ORBITAL BEER GARDEN(?: 2026)?",
  "スペースステーション(?:へ)?",
  "船外ビールテラス",
  "異星系ゲスト",
  "生ビールとBBQ",
  "出会えない",
  "地球低軌道へ",
  "接続された状態で",
  "ジョッキを片手に",
  "無重力環境のためのフルコースです",
  "30分限定の特別サービスです",
  "ダイレクトに感じられる",
  "HOPPER-\\d+",
  "地上(?:約)?\\d+km",
  "\\d{4}年\\d{1,2}月\\d{1,2}日",
  "\\d{4}年\\s夏季限定",
  "\\d{1,2}:\\d{2}出発",
  "[\\d,]+円",
  "最大\\d+名",
  "\\d+名(?:様|分)?",
  "飲み放題\\d+分",
  "\\d+分(?:間|限定|飲み放題)?",
].join("|");

const splitPattern = new RegExp(`(${protectedTextSource})`, "g");
const exactPattern = new RegExp(`^(?:${protectedTextSource})$`);

export function ProtectedText({ children }: ProtectedTextProps) {
  return children.split(splitPattern).map((fragment, index) =>
    exactPattern.test(fragment) ? (
      <span className="nowrap" key={`${fragment}-${index}`}>
        {fragment}
      </span>
    ) : (
      fragment
    ),
  );
}
