export default function Home() {
  return (
    <>
      <main className="calculator" aria-label="계산기">
        <section className="display" aria-live="polite" aria-label="계산 결과">
          <div className="expression" id="expression"></div>
          <output className="result" id="result">
            0
          </output>
        </section>

        <section className="keys" aria-label="계산기 버튼">
          <button className="key key-clear" type="button" data-action="clear">
            C
          </button>
          <button
            aria-label="한 글자 삭제"
            className="key"
            type="button"
            data-action="backspace"
          >
            ⌫
          </button>
          <button className="key key-operator" type="button" data-operator="÷">
            ÷
          </button>
          <button className="key key-operator" type="button" data-operator="×">
            ×
          </button>

          <button className="key" type="button" data-number="7">
            7
          </button>
          <button className="key" type="button" data-number="8">
            8
          </button>
          <button className="key" type="button" data-number="9">
            9
          </button>
          <button className="key key-operator" type="button" data-operator="-">
            −
          </button>

          <button className="key" type="button" data-number="4">
            4
          </button>
          <button className="key" type="button" data-number="5">
            5
          </button>
          <button className="key" type="button" data-number="6">
            6
          </button>
          <button className="key key-operator" type="button" data-operator="+">
            +
          </button>

          <button className="key" type="button" data-number="1">
            1
          </button>
          <button className="key" type="button" data-number="2">
            2
          </button>
          <button className="key" type="button" data-number="3">
            3
          </button>
          <button className="key key-equals" type="button" data-action="equals">
            =
          </button>

          <button className="key key-zero" type="button" data-number="0">
            0
          </button>
          <button className="key" type="button" data-action="decimal">
            .
          </button>
        </section>
      </main>
      <script src="/calculator.js" defer></script>
    </>
  );
}
