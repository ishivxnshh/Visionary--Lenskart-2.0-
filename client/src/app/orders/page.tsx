import Link from "next/link";
import { MOCK_ORDERS } from "@/lib/mock-data";

const STATUS_STYLES = {
  delivered: "bg-[#8bd6b6]/10 text-[#8bd6b6] border border-[#8bd6b6]/30",
  shipped: "bg-[#e9c349]/10 text-[#e9c349] border border-[#e9c349]/30",
  processing: "bg-[#bec9c2]/10 text-[#bec9c2] border border-[#bec9c2]/30",
  cancelled: "bg-[#ffb4ab]/10 text-[#ffb4ab] border border-[#ffb4ab]/30",
};

const STATUS_ICONS = {
  delivered: "check_circle",
  shipped: "local_shipping",
  processing: "pending",
  cancelled: "cancel",
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">Order History</h1>
        <Link href="/shop" className="text-[#8bd6b6] text-[14px] font-semibold hover:underline">
          Continue Shopping
        </Link>
      </div>

      <div className="space-y-6">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="glass-card rounded-2xl p-8">
            {/* Order header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <p className="text-[22px] font-medium text-[#d9e3f6]">{order.id}</p>
                <p className="text-[14px] text-[#bec9c2] mt-1">
                  Ordered on{" "}
                  {new Date(order.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-semibold ${
                    STATUS_STYLES[order.status]
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px] icon-filled">
                    {STATUS_ICONS[order.status]}
                  </span>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
                <span className="text-[22px] font-semibold text-[#8bd6b6]">${order.total}</span>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-4 mb-6">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-[#16202e] rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-[16px] font-medium text-[#d9e3f6]">{item.product.name}</p>
                    <p className="text-[12px] text-[#8bd6b6] mt-0.5">{item.product.series}</p>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2 py-0.5 glass-card rounded text-[11px] text-[#bec9c2]">
                        {item.selectedColor.name}
                      </span>
                      <span className="px-2 py-0.5 glass-card rounded text-[11px] text-[#bec9c2]">
                        {item.selectedLens.name}
                      </span>
                    </div>
                  </div>
                  <span className="text-[16px] font-semibold text-[#bec9c2]">
                    ${item.product.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer */}
            {order.trackingNumber && (
              <div className="border-t border-[#3f4944]/20 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <p className="text-[12px] text-[#bec9c2]">
                  <span className="font-semibold text-[#d9e3f6]">Tracking:</span>{" "}
                  {order.trackingNumber}
                </p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 border border-[#3f4944] rounded-lg text-[12px] font-semibold text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-all">
                    Track Package
                  </button>
                  <Link
                    href={`/shop/${order.items[0].product.id}`}
                    className="px-4 py-2 border border-[#8bd6b6]/30 rounded-lg text-[12px] font-semibold text-[#8bd6b6] hover:bg-[#8bd6b6]/10 transition-all"
                  >
                    Buy Again
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
