import Image from "next/image";

function Ethmology() {
  return (
    <section className="ethmology container" aria-labelledby="ethmology-title">
      <div className="ethmology__brand">
        <Image src="/Orisun.png" alt="Orisun" width={791} height={168} sizes="(max-width: 768px) 80vw, 34vw" />
        <p>/ō.rí.ʃũ/</p>
      </div>
      <div className="ethmology__definition">
        <h6>The origin</h6>
        <h2 id="ethmology-title">Etymology</h2>
        <p className="ethmology__parts">noun · from <strong>orí</strong> (“head”) + <strong>ìsun</strong> (“flow; spring”)</p>
        <ol>
          <li><strong>spring</strong> (a natural source of water).<small>“A ri orisun omi ninu igbo” — We found a spring of water in the forest.</small></li>
          <li><strong>origin, source.</strong><small>“Orisun imole wa ninu iwe” — The source of light is in the book.</small></li>
        </ol>
      </div>
    </section>
  );
}

export default Ethmology;
