import type { KeywordPlatform } from "@/data/keyword-platform";
import { DefinitionFormula, DefinitionLink } from "./LessonQuest";

export function EoqFormula({ lesson }: { lesson: KeywordPlatform }) {
  return <div id="eoq-formula">
    <DefinitionFormula lesson={lesson}>
      <dl>
        <div><dt>D</dt><dd>年間需要量（10,000個）</dd></div>
        <div><dt>S</dt><dd>1回あたりの発注費（5,000円）</dd></div>
        <div><dt>H</dt><dd>1個あたりの年間保管費（100円）</dd></div>
      </dl>
    </DefinitionFormula>
  </div>;
}

export function EoqHint() {
  return <p>惜しいキュ！上の<a href="#inventory-simulator">『動く図解』</a>／<DefinitionLink>『公式と定義』</DefinitionLink>を見直してみてキュ！</p>;
}
