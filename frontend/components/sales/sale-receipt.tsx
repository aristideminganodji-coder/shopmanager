"use client";

import { useState } from "react";
import { Printer } from "lucide-react";

interface ReceiptItem {
  name: string;
  quantity: number;
  price: number;
}

interface SaleReceiptProps {
  reference: string;
  date: string;
  client: string;
  phone?: string;
  paymentMethod: string;
  items: ReceiptItem[];
  subtotal: number;
  discount: number;
  total: number;
  received: number;
  remaining: number;
}

export default function SaleReceipt({
  reference,
  date,
  client,
  phone,
  paymentMethod,
  items,
  subtotal,
  discount,
  total,
  received,
  remaining,
}: SaleReceiptProps) {
  const [paperWidth, setPaperWidth] = useState<"58mm" | "80mm">("80mm");

  const change = Math.max(0, received - total);

  const formatPrice = (price: number) =>
    `${price.toLocaleString("fr-FR")} FCFA`;

  const formatDate = (value: string) =>
    new Date(`${value}T12:00:00`).toLocaleDateString("fr-FR");

  function handlePrint() {
    window.print();
  }

  return (
    <div className="space-y-4">
      {/* Commandes d'impression */}
      <div className="print:hidden">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Format du reçu
        </label>

        <div className="flex gap-2">
          {(["58mm", "80mm"] as const).map((width) => (
            <button
              key={width}
              type="button"
              onClick={() => setPaperWidth(width)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                paperWidth === width
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {width}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Printer size={18} />
          Imprimer le reçu
        </button>
      </div>

      {/* Contenu imprimable */}
      <div
        className={`receipt-print-area mx-auto bg-white p-4 text-black ${
          paperWidth === "58mm" ? "receipt-58" : "receipt-80"
        }`}
      >
        <div className="text-center">
          <h2 className="text-lg font-bold uppercase">NOM DE VOTRE BOUTIQUE</h2>

          <p className="mt-1 text-xs">Adresse de votre boutique</p>

          <p className="text-xs">Téléphone : à renseigner</p>

          <p className="mt-3 border-b border-dashed border-black pb-3 text-sm font-bold">
            REÇU DE VENTE
          </p>
        </div>

        <div className="my-3 space-y-1 text-xs">
          <p>
            <strong>Référence :</strong> {reference}
          </p>
          <p>
            <strong>Date :</strong> {formatDate(date)}
          </p>
          <p>
            <strong>Client :</strong> {client}
          </p>

          {phone && (
            <p>
              <strong>Téléphone :</strong> {phone}
            </p>
          )}

          <p>
            <strong>Paiement :</strong> {paymentMethod}
          </p>
        </div>

        <div className="border-y border-dashed border-black py-2">
          <div className="mb-2 grid grid-cols-[1fr_auto] gap-2 text-xs font-bold">
            <span>Article</span>
            <span>Montant</span>
          </div>

          {items.map((item, index) => (
            <div key={index} className="mb-2 text-xs">
              <p className="font-medium">{item.name}</p>
              <div className="flex justify-between gap-2">
                <span>
                  {item.quantity} × {formatPrice(item.price)}
                </span>
                <span>{formatPrice(item.quantity * item.price)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2 text-xs">
          <div className="flex justify-between gap-2">
            <span>Sous-total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between gap-2">
            <span>Remise</span>
            <span>- {formatPrice(discount)}</span>
          </div>

          <div className="flex justify-between gap-2 border-t border-black pt-2 text-sm font-bold">
            <span>TOTAL</span>
            <span>{formatPrice(total)}</span>
          </div>

          <div className="flex justify-between gap-2">
            <span>Montant reçu</span>
            <span>{formatPrice(received)}</span>
          </div>

          {remaining > 0 ? (
            <div className="flex justify-between gap-2 font-bold">
              <span>Reste à payer</span>
              <span>{formatPrice(remaining)}</span>
            </div>
          ) : (
            <div className="flex justify-between gap-2">
              <span>Monnaie à rendre</span>
              <span>{formatPrice(change)}</span>
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-dashed border-black pt-3 text-center text-xs">
          <p className="font-semibold">Merci pour votre confiance !</p>
          <p className="mt-1">À bientôt.</p>
        </div>
      </div>

      {/* Styles spécifiques à l'impression */}
      <style jsx global>{`
        @media print {
          @page {
            margin: 0;
            size: auto;
          }

          body * {
            visibility: hidden !important;
          }

          .receipt-print-area,
          .receipt-print-area * {
            visibility: visible !important;
          }

          .receipt-print-area {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            margin: 0 !important;
            padding: 4mm !important;
            color: #000 !important;
            background: #fff !important;
            box-shadow: none !important;
          }

          .receipt-print-area.receipt-58 {
            width: 58mm !important;
          }

          .receipt-print-area.receipt-80 {
            width: 80mm !important;
          }
        }

        .receipt-print-area {
          box-sizing: border-box;
          width: 100%;
          max-width: 340px;
          font-family: Arial, sans-serif;
        }
      `}</style>
    </div>
  );
}
