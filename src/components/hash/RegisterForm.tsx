// =============================================================================
// ChainProof — RegisterForm Component
// Multi-step form to compute hash and register it on-chain
// =============================================================================

'use client';

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FileDropZone } from './FileDropZone';
import { HashDisplay } from './HashDisplay';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea, Select, Label, Separator } from '@/components/ui/primitives';
import { Card, CardContent } from '@/components/ui/card';
import { useVerify } from '@/hooks/useVerify';
import { useRegisterHash } from '@/hooks/useHashRecord';
import { DataType } from '@/types';
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, Database, Globe, Type } from 'lucide-react';
import { getEtherscanUrl, cn } from '@/lib/utils';
import Link from 'next/link';

const registerSchema = z.object({
  label: z.string().min(3, 'Label must be at least 3 characters').max(100),
  dataType: z.nativeEnum(DataType),
  textInput: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  
  const { computeClientSideHash, clientHash, isComputing } = useVerify();
  const registerMutation = useRegisterHash();

  const {
    control,
    handleSubmit,
    watch,
    getValues,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      dataType: DataType.FILE,
      label: '',
      textInput: '',
    },
  });

  const dataType = watch('dataType');

  const onComputeHash = async () => {
    if (dataType === DataType.FILE) {
      if (!selectedFile) return;
      await computeClientSideHash(selectedFile);
      setStep(2);
    } else {
      const textInputVal = getValues('textInput');
      if (!textInputVal) return;
      await computeClientSideHash(textInputVal);
      setStep(2);
    }
  };

  const onSubmit = async (data: RegisterFormData) => {
    try {
      if (dataType === DataType.FILE && selectedFile) {
        const formData = new FormData();
        formData.append('file', selectedFile);
        formData.append('label', data.label);
        formData.append('dataType', data.dataType);
        await registerMutation.mutateAsync(formData);
      } else if (data.textInput) {
        await registerMutation.mutateAsync({
          text: data.textInput,
          label: data.label,
          dataType: data.dataType,
        });
      }
      setStep(3);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  // ─── Step 3: Success ───────────────────────────────────────────────────
  if (step === 3 && registerMutation.data) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/20 glow-emerald">
          <CheckCircle2 className="h-12 w-12 text-emerald-400" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-white">Registration Successful</h2>
        <p className="mb-8 text-slate-400">
          Your data proof has been initiated and broadcast to the network.
        </p>
        
        <div className="w-full max-w-md space-y-4">
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-left">
            <Label className="text-xs">Record ID (Verification ID)</Label>
            <p className="mt-1 font-mono text-sm text-slate-200">{registerMutation.data.recordId}</p>
          </div>
          
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-left">
            <Label className="text-xs">Transaction Hash</Label>
            <a 
              href={getEtherscanUrl(registerMutation.data.txHash)} 
              target="_blank" 
              rel="noreferrer"
              className="mt-1 block font-mono text-sm text-violet-400 hover:underline truncate"
            >
              {registerMutation.data.txHash}
            </a>
          </div>

          <Button asChild className="w-full mt-6">
            <Link href={`/dashboard/records/${registerMutation.data.recordId}`}>
              View Record Details
            </Link>
          </Button>
          <Button 
            variant="ghost" 
            className="w-full"
            onClick={() => {
              setStep(1);
              setSelectedFile(null);
            }}
          >
            Register another proof
          </Button>
        </div>
      </div>
    );
  }

  // ─── Main Form ─────────────────────────────────────────────────────────
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4">
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors", step >= 1 ? "border-violet-500 bg-violet-500 text-white" : "border-slate-700 bg-slate-800 text-slate-400")}>1</div>
        <div className={cn("h-[2px] w-12 transition-colors", step >= 2 ? "bg-violet-500" : "bg-slate-700")} />
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors", step >= 2 ? "border-violet-500 bg-violet-500 text-white" : "border-slate-700 bg-slate-800 text-slate-400")}>2</div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Step 1: Input */}
        <div className={cn("space-y-6", step !== 1 && "hidden")}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="dataType">What type of data are you registering?</Label>
              <Controller
                name="dataType"
                control={control}
                render={({ field }) => (
                  <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                      { v: DataType.FILE, l: 'File', i: FileText },
                      { v: DataType.TEXT, l: 'Text', i: Type },
                      { v: DataType.JSON, l: 'JSON', i: Database },
                      { v: DataType.API_RESPONSE, l: 'API', i: Globe },
                    ].map((type) => (
                      <label
                        key={type.v}
                        className={cn(
                          "relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-4 transition-all",
                          field.value === type.v 
                            ? "border-violet-500 bg-violet-500/10 shadow-[0_0_15px_rgba(124,58,237,0.15)]" 
                            : "border-slate-800 bg-slate-900/50 hover:bg-slate-800"
                        )}
                      >
                        <input
                          type="radio"
                          className="sr-only"
                          {...field}
                          value={type.v}
                          checked={field.value === type.v}
                        />
                        <type.i className={cn("h-6 w-6", field.value === type.v ? "text-violet-400" : "text-slate-500")} />
                        <span className={cn("text-xs font-medium", field.value === type.v ? "text-violet-200" : "text-slate-400")}>{type.l}</span>
                      </label>
                    ))}
                  </div>
                )}
              />
            </div>

            {dataType === DataType.FILE ? (
              <div className="pt-4 animate-fade-in">
                <Label className="mb-2 block">Upload File</Label>
                <FileDropZone onFileSelect={setSelectedFile} isLoading={isComputing} />
              </div>
            ) : (
              <div className="pt-4 animate-fade-in">
                <Label className="mb-2 block">Paste Content</Label>
                <Controller
                  name="textInput"
                  control={control}
                  render={({ field }) => (
                    <Textarea 
                      {...field} 
                      placeholder={dataType === DataType.JSON ? "{ \"key\": \"value\" }" : "Enter text here..."}
                      className="font-mono text-sm"
                    />
                  )}
                />
              </div>
            )}
          </div>

          <div className="flex justify-end pt-4">
            <Button
              type="button"
              onClick={() => {
                if (dataType === DataType.FILE && !selectedFile) return;
                onComputeHash();
              }}
              disabled={
                (dataType === DataType.FILE && !selectedFile) ||
                (dataType !== DataType.FILE && !watch('textInput')) ||
                isComputing
              }
              isLoading={isComputing}
              className="w-full sm:w-auto min-w-[160px]"
            >
              Compute Hash <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Step 2: Confirmation & Metadata */}
        <div className={cn("space-y-6", step !== 2 && "hidden")}>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="mb-4 text-sm font-medium text-slate-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              Cryptographic Proof Generated
            </h3>
            {clientHash && (
              <HashDisplay hash={clientHash} label="Client-side SHA-256 Hash" />
            )}
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="label">Record Label</Label>
              <Controller
                name="label"
                control={control}
                render={({ field }) => (
                  <Input 
                    {...field} 
                    id="label" 
                    placeholder="e.g., Q3 Financial Report.pdf" 
                    error={errors.label?.message}
                  />
                )}
              />
              <p className="text-xs text-slate-500">Provide a human-readable name to identify this record.</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4">
            <Button variant="ghost" type="button" onClick={() => setStep(1)} disabled={registerMutation.isPending}>
              Back
            </Button>
            <Button 
              type="submit" 
              isLoading={registerMutation.isPending}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 shadow-emerald-500/25 min-w-[200px]"
            >
              Register On-Chain
            </Button>
          </div>
        </div>

      </form>
    </div>
  );
}
