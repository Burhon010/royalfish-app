import { useState } from "react";
import { useCart } from "@/entities/cart";
import { isOrderable, unitsPerBlock, type WholesaleProduct } from "../model/wholesale-product";
import { WholesaleProductCard } from "./WholesaleProductCard";
import { useFlash } from "@/shared/lib/timing";
import { blocksWord } from "@/shared/lib/format";
import { Icon } from "@/shared/ui/icon";
import { QtyStepper } from "@/shared/ui/qty-stepper";

/**
 * Карточка оптового товара с выбором количества блоками:
 * 1 блок = минимальная партия товара, «+» добавляет сразу целый блок.
 * В заявку записывается количество в штуках.
 */
export function RequestProductCard({ product, hidden }: { product: WholesaleProduct; hidden?: boolean }) {
  const { add } = useCart();
  const [blocks, setBlocks] = useState(0);
  const [added, flashAdded] = useFlash(1100);
  const [emptyFlash, flashEmpty] = useFlash(600);

  const perBlock = unitsPerBlock(product);
  const canOrder = product.inStock && isOrderable(product);
  const maxBlocks = Math.floor(999 / perBlock) || 1;

  const note = blocks > 0 ? `${blocks} ${blocksWord(blocks)} = ${blocks * perBlock} шт.` : `1 блок = ${perBlock} шт.`;

  const handleAdd = () => {
    if (blocks < 1) return flashEmpty();
    add(product.id, blocks * perBlock);
    setBlocks(0);
    flashAdded();
  };

  const actions = canOrder ? (
    <>
      <QtyStepper
        value={blocks}
        flash={emptyFlash}
        onDecrement={() => setBlocks((v) => Math.max(0, v - 1))}
        onIncrement={() => setBlocks((v) => Math.min(maxBlocks, v + 1))}
      />
      <button type="button" className={`btn-add-cart${added ? " is-added" : ""}`} aria-label="В заявку" onClick={handleAdd}>
        {added ? (
          <>
            <span className="btn-label">Добавлено </span>✓
          </>
        ) : (
          <>
            <Icon name="cart-add" className="btn-ico" />
            <span className="btn-label">В заявку</span>
          </>
        )}
      </button>
    </>
  ) : (
    <button type="button" className="btn-add-cart" disabled>
      {isOrderable(product) ? "Нет в наличии" : "Цена по запросу"}
    </button>
  );

  return <WholesaleProductCard product={product} hidden={hidden} blockNote={note} actions={actions} />;
}
