      {/* 速度控制 */}
      <div className="min-w-[220px] flex-1">
        <div className="mb-1.5 flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/40" id="speed-label">
            时间流速
          </span>
          <span className="font-display text-lg leading-none text-solar-300" aria-live="polite">
            {formatSpeed(speed)}
            <span className="ml-0.5 text-xs text-solar-300/60">×</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={sliderVal}
            aria-label="模拟速度滑块"
            aria-labelledby="speed-label"
            onChange={(e) => onSpeedChange(fromSlider(Number(e.target.value)))}
            className="speed-slider flex-1"
            style={{ ['--fill' as string]: `${sliderVal}%` }}
          />
          <div className="flex gap-1" role="group" aria-label="速度预设按钮">
            {PRESETS.map((v) => (\n              <button\n                key={v}\n                type="button"\n                onClick={() => onSpeedChange(v)}\n                aria-pressed={Math.abs(speed - v) < 0.01}\n                className={`cursor-pointer rounded-md border px-1.5 py-0.5 text-[10px] tabular-nums transition-all duration-150 ${\n                  Math.abs(speed - v) < 0.01\n                    ? 'border-solar-400/70 bg-solar-400/15 text-solar-300'\n                    : 'border-white/12 text-white/40 hover:border-white/30 hover:text-white/70'\n                }`}\n              >\n                {v}×\n              </button>\n            ))}\n          </div>
        </div>
      </div>
