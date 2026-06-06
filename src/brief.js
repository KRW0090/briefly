export const emptyBrief = () => ({
  title: "",
  goal: "",
  audience: "",
  context: "",
  inputs: "",
  constraints: "",
  output: "",
  done: "",
});

export const fieldMeta = [
  ["goal", "目的", "何を達成したい？", "例：新機能の告知文を作り、事前登録を増やす"],
  ["audience", "読み手・利用者", "誰に届ける？", "例：AIツールに興味はあるが、まだ使っていない会社員"],
  ["context", "前提・背景", "AIが知るべき状況は？", "例：来月公開。競合より操作が簡単なことが強み"],
  ["inputs", "使ってよい素材", "参照情報や素材は？", "例：機能一覧、ユーザーインタビュー、既存LP"],
  ["constraints", "制約", "避けたいこと・守る条件は？", "例：誇張表現なし。300字以内。専門用語を避ける"],
  ["output", "出力形式", "どんな形で受け取る？", "例：見出し、本文、CTAの3部構成。Markdown"],
  ["done", "完了条件", "何を満たせば完成？", "例：初見で価値が伝わり、CTAが一つに絞られている"],
];

export function scoreBrief(brief) {
  const filled = fieldMeta.filter(([key]) => brief[key]?.trim()).length;
  const titlePoint = brief.title?.trim() ? 1 : 0;
  return Math.round(((filled + titlePoint) / (fieldMeta.length + 1)) * 100);
}

export function briefToMarkdown(brief) {
  const title = brief.title.trim() || "無題のブリーフ";
  const sections = fieldMeta
    .filter(([key]) => brief[key]?.trim())
    .map(([key, label]) => `## ${label}\n${brief[key].trim()}`)
    .join("\n\n");

  return `# ${title}\n\nあなたは以下のブリーフに沿って作業してください。不明点が成果を左右する場合は、作業前に質問してください。\n\n${sections}`.trim();
}

export const templates = {
  writing: {
    title: "新機能の告知文を作る",
    goal: "新機能の価値を一読で伝え、事前登録ページへの訪問を増やす。",
    audience: "AIツールに興味はあるが、まだ日常的には使っていない会社員。",
    context: "来月公開予定。複雑な設定なしで使えることが最大の強み。",
    inputs: "機能一覧、ユーザーインタビューの要点、既存のブランドトーン。",
    constraints: "誇張表現なし。専門用語を避ける。本文は300字以内。",
    output: "見出し3案と、各案に対応する本文・CTAをMarkdownで。",
    done: "初見で対象者と価値が伝わり、CTAが一つに絞られている。",
  },
  research: {
    title: "競合リサーチを整理する",
    goal: "市場の空白と、次に検証すべき仮説を明確にする。",
    audience: "プロダクト責任者とデザイナー。",
    context: "新規サービスの企画初期。実装前に差別化の根拠が必要。",
    inputs: "競合URL、利用者レビュー、料金ページ。",
    constraints: "推測と事実を分ける。出典URLを必ず添える。",
    output: "比較表、共通する不満、機会領域、検証質問5つ。",
    done: "次のユーザーインタビューで検証できる問いに落ちている。",
  },
  build: {
    title: "小さなWeb機能を実装する",
    goal: "既存アプリに、ユーザーが迷わず使える新機能を追加する。",
    audience: "既存ユーザーとコードレビュー担当者。",
    context: "現行の設計パターンを維持し、変更範囲を小さくしたい。",
    inputs: "要件、既存コード、デザイン参考、テスト環境。",
    constraints: "新規依存を増やさない。アクセシビリティを保つ。",
    output: "実装、テスト、変更点と検証結果の短い説明。",
    done: "主要フローがテストされ、既存機能に回帰がない。",
  },
};
