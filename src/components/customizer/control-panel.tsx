"use client";

import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { WidgetField } from "@/lib/widgets/types";

interface ControlPanelProps {
  fields: WidgetField[];
  values: Record<string, string | number | boolean>;
  onChange: (key: string, value: string | number | boolean) => void;
}

export function ControlPanel({ fields, values, onChange }: ControlPanelProps) {
  const getValue = (field: WidgetField) => {
    return values[field.key] !== undefined
      ? values[field.key]
      : field.defaultValue;
  };

  return (
    <div className="space-y-6">
      {fields.map((field) => (
        <div key={field.key} className="space-y-2">
          <label className="text-sm font-medium text-app-text">
            {field.label}
          </label>

          {field.type === "text" && (
            <Input
              value={String(getValue(field))}
              onChange={(e) => onChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className="bg-white/5 border-white/10 text-white placeholder:text-app-muted/50 rounded-xl focus:ring-2 focus:ring-app-primary/50 focus:border-app-primary/50"
            />
          )}

          {field.type === "color" && (
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="color"
                  value={String(getValue(field))}
                  onChange={(e) => onChange(field.key, e.target.value)}
                  className="w-10 h-10 rounded-xl border-2 border-white/10 cursor-pointer bg-transparent"
                />
              </div>
              <Input
                value={String(getValue(field))}
                onChange={(e) => onChange(field.key, e.target.value)}
                className="bg-white/5 border-white/10 text-white rounded-xl font-mono text-sm flex-1 focus:ring-2 focus:ring-app-primary/50"
              />
            </div>
          )}

          {field.type === "toggle" && (
            <div className="flex items-center gap-3">
              <Switch
                checked={Boolean(getValue(field))}
                onCheckedChange={(checked) => onChange(field.key, checked)}
              />
              <span className="text-sm text-app-muted">
                {Boolean(getValue(field)) ? "Enabled" : "Disabled"}
              </span>
            </div>
          )}

          {field.type === "select" && field.options && (
            <Select
              value={String(getValue(field))}
              onValueChange={(v) => onChange(field.key, v)}
            >
              <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-xl focus:ring-2 focus:ring-app-primary/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-app-surface border-white/10 text-white rounded-xl">
                {field.options.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="text-white hover:bg-white/10 focus:bg-white/10 rounded-lg"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {field.type === "slider" && (
            <div className="space-y-3">
              <Slider
                value={[Number(getValue(field))]}
                onValueChange={([v]) => onChange(field.key, v)}
                min={field.min || 0}
                max={field.max || 100}
                step={field.step || 1}
                className="w-full"
              />
              <div className="flex items-center justify-between text-xs text-app-muted">
                <span>{field.min || 0}</span>
                <span className="text-app-primary font-semibold">
                  {Number(getValue(field))}
                </span>
                <span>{field.max || 100}</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
