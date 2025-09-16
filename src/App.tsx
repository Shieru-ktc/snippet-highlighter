import { useState } from "react";
import "./App.css";

type MarkerColor = "red" | "blue" | "green" | "yellow" | "unmarked";
interface Marker {
  start: number;
  end: number;
  color: MarkerColor;
}

// ダミーデータ
// 実際にはAPIなどから取得する
const markerData: Marker[] = [
  {
    start: 0,
    end: 3,
    color: "red",
  },
  {
    start: 7,
    end: 24,
    color: "blue",
  },
];

function getHighlightData(markerData: Marker[], index: number) {
  return (
    markerData.find(
      (marker) => index >= marker.start && index < marker.end
    ) || {
      start: -1,
      end: -1,
      color: "unmarked" as MarkerColor,
      markerNotice: "",
    }
  );
}

function getNextMarker(index: number) {
  const nextMarker = markerData.find((marker) => marker.start > index);
  return nextMarker?.start;
}

function App() {
  const [text, setText] = useState("");

  const renderText = (inputText: string) => {
    // inputTextを分析する
    // ダミーデータであるmarkerDataを使用して、特定の範囲をハイライトする
    // markerDataにはハイライトすべき範囲と色しか含まれていないので、"ハイライトすべき" "通常テキスト" を分けて考える

    // iはカーソル位置的な
    let i = 0;

    // ここにspan要素を貯めていく
    let spans = [];
    while (i < inputText.length) {
      const highlightData = getHighlightData(markerData, i);
      if (highlightData.color !== "unmarked") {
        // ここはハイライトすべきなので、ハイライト用のspanを追加
        const { start, end, color } = highlightData;
        spans.push(
          <span key={i} className={`highlight ${color}`}>
            {inputText.slice(start, end)}
          </span>
        );
        // ハイライト範囲の終わりまでシーク
        i = end;
      } else {
        // 次のマーカーまでを通常テキストとして追加
        const nextMarkerStart = getNextMarker(i) || inputText.length;
        spans.push(<span key={i}>{inputText.slice(i, nextMarkerStart)}</span>);
        // 次のマーカーまでシーク; なければテキストの終わりまで
        i = nextMarkerStart;
      }
    }
    return spans;
  };

  return (
    <>
      <div className="container">
        <div className="tooltip" onClick={() => alert(`${markerData.length} markers found`)}>
          {markerData.length} markers found
        </div>
        <div className="highlight-layer">{renderText(text)}</div>
        <textarea
          value={text}
          onInput={(e) => setText(e.currentTarget.value)}
          className="textarea"
          spellCheck={false}
        ></textarea>
      </div>
    </>
  );
}

export default App;
