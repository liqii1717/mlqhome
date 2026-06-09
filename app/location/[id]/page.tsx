'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowLeft, Plus, Sparkles, Timer } from 'lucide-react';
import { calculateRemainingPercent, Item } from '../../../types';

const locations = [
  { id: 'dorm', name: '我的宿舍', title: 'MLQ的宿舍' },
  { id: 'home', name: '我的家', title: 'MLQ的家' },
  { id: 'apartment', name: '我的出租屋', title: 'MLQ的出租屋' },
];

const wishListItems = [
  { id: 'wish-1', name: '复古茶杯', price: 128, icon: '☕' },
  { id: 'wish-2', name: '加湿器', price: 298, icon: '💧' },
];

function getDateDaysAgo(days: number) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

const sampleItems: Record<string, Item[]> = {
  dorm: [
    {
      id: 'item-1',
      name: '洗发水',
      locationId: 'dorm',
      imageUrl: '',
      totalVolume: 320,
      unit: 'ml',
      dailyConsumption: 36,
      frequency: 'daily',
      openedDate: getDateDaysAgo(8),
      expirationDate: getDateDaysAgo(120),
      price: 49,
      isWishlist: false,
    },
    {
      id: 'item-2',
      name: '牙膏',
      locationId: 'dorm',
      imageUrl: '',
      totalVolume: 120,
      unit: 'g',
      dailyConsumption: 8,
      frequency: 'daily',
      openedDate: getDateDaysAgo(10),
      expirationDate: getDateDaysAgo(180),
      price: 18,
      isWishlist: false,
    },
    {
      id: 'item-3',
      name: '护手霜',
      locationId: 'dorm',
      imageUrl: '',
      totalVolume: 75,
      unit: 'ml',
      dailyConsumption: 5,
      frequency: 'daily',
      openedDate: getDateDaysAgo(2),
      expirationDate: getDateDaysAgo(365),
      price: 35,
      isWishlist: false,
    },
  ],
  home: [
    {
      id: 'item-4',
      name: '牛奶',
      locationId: 'home',
      imageUrl: '',
      totalVolume: 1000,
      unit: 'ml',
      dailyConsumption: 120,
      frequency: 'daily',
      openedDate: getDateDaysAgo(3),
      expirationDate: getDateDaysAgo(14),
      price: 28,
      isWishlist: false,
    },
    {
      id: 'item-5',
      name: '茶叶罐',
      locationId: 'home',
      imageUrl: '',
      totalVolume: 1,
      unit: 'pcs',
      dailyConsumption: 0,
      frequency: 'weekly',
      openedDate: getDateDaysAgo(0),
      expirationDate: getDateDaysAgo(365),
      price: 68,
      isWishlist: false,
    },
  ],
  apartment: [
    {
      id: 'item-6',
      name: '洗洁精',
      locationId: 'apartment',
      imageUrl: '',
      totalVolume: 500,
      unit: 'ml',
      dailyConsumption: 40,
      frequency: 'daily',
      openedDate: getDateDaysAgo(9),
      expirationDate: getDateDaysAgo(240),
      price: 22,
      isWishlist: false,
    },
    {
      id: 'item-7',
      name: '速溶咖啡',
      locationId: 'apartment',
      imageUrl: '',
      totalVolume: 200,
      unit: 'g',
      dailyConsumption: 20,
      frequency: 'daily',
      openedDate: getDateDaysAgo(3),
      expirationDate: getDateDaysAgo(365),
      price: 56,
      isWishlist: false,
    },
  ],
};

interface PageProps {
  params: {
    id: string;
  };
}

export default function LocationDetailPage({ params }: PageProps) {
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isAddWishOpen, setIsAddWishOpen] = useState(false);
  const [wishUrl, setWishUrl] = useState('');
  const [wishForm, setWishForm] = useState({ name: '', price: '', channel: '' });
  const [itemForm, setItemForm] = useState({
    name: '',
    totalVolume: '',
    unit: 'ml',
    dailyConsumption: '',
    frequency: 'daily',
    openedDate: '',
  });

  const location = locations.find((item) => item.id === params.id) ?? locations[0];

  const items = useMemo(() => sampleItems[params.id] ?? [], [params.id]);

  const title = location.title;

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-4 py-8 sm:px-8">
      <div className="mx-auto w-full max-w-6xl rounded-[32px] border-2 border-slate-800 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:p-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
              <ArrowLeft className="h-4 w-4" /> 返回主页
            </Link>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              这是该位置的物品详情页面，底部愿望清单会展示未来想要补入的好物。
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddItemOpen(true)}
            className="inline-flex items-center justify-center rounded-full border-2 border-slate-800 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            + 添加1
          </button>
        </div>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const percent = calculateRemainingPercent(item);
            const isLow = percent <= 20;
            return (
              <div
                key={item.id}
                className={`rounded-3xl border-2 p-6 transition ${
                  isLow
                    ? 'border-rose-300 bg-rose-50/80 shadow-[0_12px_40px_rgba(251,207,202,0.4)] animate-breathe will-change-opacity'
                    : 'border-slate-800 bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-3xl text-2xl ${isLow ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-950'}`}>
                    {item.unit === 'ml' ? '💧' : item.unit === 'g' ? '🌾' : item.unit === 'pcs' ? '📦' : '🧴'}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-950">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.totalVolume} {item.unit}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 text-sm">
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ${isLow ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}`}>
                    <Timer className="h-4 w-4" />{isLow ? '补货提醒' : '剩余'}
                  </span>
                  <span className={`text-sm font-semibold ${isLow ? 'text-rose-700' : 'text-slate-950'}`}>{Math.round(percent)}%</span>
                </div>

                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all ${isLow ? 'bg-rose-500' : 'bg-slate-950'}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        <section className="mt-10 rounded-[28px] border-2 border-slate-800 bg-[#fbf7f2] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.38em] text-slate-500">未来想要</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">愿望清单</h2>
            </div>
            <button
              type="button"
              onClick={() => setIsAddWishOpen(true)}
              className="inline-flex items-center justify-center rounded-full border-2 border-slate-800 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              + 添加2
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {wishListItems.map((wish) => (
              <div key={wish.id} className="flex items-center gap-4 rounded-3xl border-2 border-slate-800 bg-white p-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-2xl">
                  {wish.icon}
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-950">{wish.name}</p>
                  <p className="mt-1 text-sm text-slate-600">¥{wish.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {isAddItemOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-[32px] border-2 border-slate-800 bg-[#FAF8F5] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.16)]">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-slate-500">添加新物品</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">手绘表单</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsAddItemOpen(false)}
                className="rounded-full border-2 border-slate-800 bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                取消
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <label className="block rounded-3xl border-2 border-dashed border-slate-800 bg-white p-6 text-center text-slate-500">
                <div className="mb-3 flex h-32 items-center justify-center rounded-3xl bg-slate-100 text-5xl">📷</div>
                <p className="text-sm">上传图片占位</p>
                <p className="mt-2 text-xs text-slate-400">手绘风格封面</p>
              </label>

              <div className="space-y-4 rounded-3xl border-2 border-slate-800 bg-white p-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">名称</label>
                  <input
                    type="text"
                    value={itemForm.name}
                    onChange={(event) => setItemForm({ ...itemForm, name: event.target.value })}
                    placeholder="例如：草本洗发水"
                    className="w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    总量
                    <input
                      type="number"
                      value={itemForm.totalVolume}
                      onChange={(event) => setItemForm({ ...itemForm, totalVolume: event.target.value })}
                      placeholder="320"
                      className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    单位
                    <select
                      value={itemForm.unit}
                      onChange={(event) => setItemForm({ ...itemForm, unit: event.target.value })}
                      className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                    >
                      <option value="ml">ml</option>
                      <option value="g">g</option>
                      <option value="pcs">件</option>
                    </select>
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    日均消耗
                    <input
                      type="number"
                      value={itemForm.dailyConsumption}
                      onChange={(event) => setItemForm({ ...itemForm, dailyConsumption: event.target.value })}
                      placeholder="15"
                      className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    频率
                    <select
                      value={itemForm.frequency}
                      onChange={(event) => setItemForm({ ...itemForm, frequency: event.target.value as 'daily' | 'weekly' })}
                      className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                    >
                      <option value="daily">daily</option>
                      <option value="weekly">weekly</option>
                    </select>
                  </label>
                </div>
                <label className="block text-sm font-medium text-slate-700">
                  开封日期
                  <input
                    type="date"
                    value={itemForm.openedDate}
                    onChange={(event) => setItemForm({ ...itemForm, openedDate: event.target.value })}
                    className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                  />
                </label>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsAddItemOpen(false)}
                className="rounded-full border-2 border-slate-800 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => setIsAddItemOpen(false)}
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                保存并关闭
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isAddWishOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-[32px] border-2 border-slate-800 bg-[#FAF8F5] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.16)]">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-rose-500" />
                <div>
                  <p className="text-sm uppercase tracking-[0.4em] text-slate-500">添加愿望</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">智能链接识别</h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddWishOpen(false)}
                className="rounded-full border-2 border-slate-800 bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                取消
              </button>
            </div>

            <div className="space-y-5 rounded-3xl border-2 border-slate-800 bg-white p-5">
              <label className="block text-sm font-medium text-slate-700">
                智能链接识别
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={wishUrl}
                    onChange={(event) => setWishUrl(event.target.value)}
                    placeholder="输入商品链接，例如：https://..."
                    className="w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (wishUrl.trim()) {
                        setWishForm({ name: '【Mock】始祖鸟高端香薰', price: '599', channel: '淘宝' });
                      }
                    }}
                    className="inline-flex items-center justify-center rounded-full border-2 border-slate-800 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                  >
                    识别
                  </button>
                </div>
              </label>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm font-medium text-slate-700">
                  名称
                  <input
                    type="text"
                    value={wishForm.name}
                    onChange={(event) => setWishForm({ ...wishForm, name: event.target.value })}
                    placeholder="自动识别结果"
                    className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  价格
                  <input
                    type="text"
                    value={wishForm.price}
                    onChange={(event) => setWishForm({ ...wishForm, price: event.target.value })}
                    placeholder="¥599"
                    className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  渠道
                  <input
                    type="text"
                    value={wishForm.channel}
                    onChange={(event) => setWishForm({ ...wishForm, channel: event.target.value })}
                    placeholder="淘宝"
                    className="mt-2 w-full rounded-3xl border-2 border-slate-200 bg-[#faf8f5] px-4 py-3 text-slate-950 outline-none transition focus:border-slate-800"
                  />
                </label>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsAddWishOpen(false)}
                className="rounded-full border-2 border-slate-800 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => setIsAddWishOpen(false)}
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                保存愿望
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
