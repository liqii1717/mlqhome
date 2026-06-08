'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Home, Plus, Search } from 'lucide-react';

const locations = [
  { id: 'dorm', name: '我的宿舍' },
  { id: 'home', name: '我的家' },
  { id: 'apartment', name: '我的出租屋' },
];

const viewOptions = ['按位置', '按物品'] as const;

function HouseIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative mx-auto h-[88px] w-[88px]">
      <div className={`absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2 border-l-[24px] border-r-[24px] border-b-[22px] border-l-transparent border-r-transparent ${isActive ? 'border-b-slate-950' : 'border-b-slate-800'}`} />
      <div className={`absolute top-[22px] left-1/2 w-[60px] -translate-x-1/2 rounded-[18px] border-2 ${isActive ? 'border-slate-950' : 'border-slate-800'} bg-white h-[50px]`} />
      <div className="absolute left-[18px] top-[42px] h-4 w-8 rounded-sm bg-slate-950/10" />
      <div className="absolute left-[44px] top-[42px] h-4 w-8 rounded-sm bg-slate-950/10" />
    </div>
  );
}

function OutlineHouseCard() {
  return (
    <div className="flex h-full items-center justify-center rounded-3xl bg-slate-100 p-5">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-slate-950 shadow-[0_4px_0_rgba(15,23,42,0.1)]">
        <Plus className="h-8 w-8" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const [viewMode, setViewMode] = useState<(typeof viewOptions)[number]>('按位置');

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-4 py-8 sm:px-8">
      <div className="mx-auto w-full max-w-6xl rounded-[32px] border-2 border-slate-800 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:p-10">
        <section className="mb-8">
          <p className="text-sm uppercase tracking-[0.45em] text-slate-500">轻松管理 · 温柔记录</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-950">MLQ的物品</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            这是一个极简物品管理首页，带有手绘线条风格与奶白色调。点击位置卡片查看当前房屋物品详情。
          </p>
        </section>

        <section className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex overflow-hidden rounded-full border-2 border-slate-800 bg-white p-1">
            {viewOptions.map((option) => {
              const isActive = viewMode === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setViewMode(option)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition ${isActive ? 'bg-slate-950 text-white shadow-[0_10px_20px_rgba(15,23,42,0.15)]' : 'text-slate-700 hover:bg-slate-100'}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <label className="relative flex w-full items-center rounded-full border-2 border-slate-800 bg-white px-4 py-3 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.06)] sm:max-w-md">
            <Search className="mr-3 h-5 w-5 text-slate-500" />
            <input
              type="search"
              placeholder="🔍 查找我的物品..."
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {locations.map((location) => (
            <Link
              key={location.id}
              href={`/location/${location.id}`}
              className="group flex flex-col rounded-3xl border-2 bg-white p-6 text-left transition hover:border-slate-950"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-950">
                  <Home className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-6">
                <HouseIcon isActive={false} />
              </div>
              <div className="mt-6 text-lg font-medium text-slate-950">{location.name}</div>
              <p className="mt-2 text-sm text-slate-500">点击查看该位置的物品详情</p>
            </Link>
          ))}

          <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-dashed border-slate-800 bg-white p-6">
            <div className="mb-4 text-sm text-slate-500">新增位置</div>
            <OutlineHouseCard />
            <div className="mt-6 text-sm text-slate-700">创建自己的房屋卡片</div>
          </div>
        </section>
      </div>
    </main>
  );
}
