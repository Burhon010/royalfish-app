import { useState } from "react";
import type { PartnerProduct } from "../model/partner-product";
import { useFlash } from "@/shared/lib/timing";
import { blocksWord } from "@/shared/lib/format";
import { QtyStepper } from "@/shared/ui/qty-stepper";

interface Props {
  product: PartnerProduct;
  onAdd: (productId: number, blocks: number) => void;
}

/** Выбор количества блоков на карточке кабинета и «В корзину». */
export function AddBlocksToCart({ product: p, onAdd }: Props) {
  const [blocks, setBlocks] = useState(0);
  const [added, flashAdded] = useFlash(1100);
  const [empty, flashEmpty] = useFlash(600);

  const calc = blocks < 1 ? "Выберите количество блоков" : `${blocks} ${blocksWord(blocks)} × ${p.unitsPerBlock} = ${blocks * p.unitsPerBlock} шт.`;

  return (
    <>
      <div className="portal-card-calc">{calc}</div>
      <QtyStepper
        value={blocks}
        flash={empty}
        onDecrement={() => setBlocks((v) => Math.max(0, v - 1))}
        onIncrement={() => setBlocks((v) => Math.min(999, v + 1))}
      />
      <button
        type="button"
        className="btn-add-cart"
        onClick={() => {
          if (blocks < 1) return flashEmpty();
          onAdd(p.id, blocks);
          setBlocks(0);
          flashAdded();
        }}
      >
        {added ? "Добавлено ✓" : "В корзину"}
      </button>
    </>
  );
}
