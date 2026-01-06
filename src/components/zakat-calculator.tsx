
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Percent, Info, IndianRupeeIcon, TrendingUp } from 'lucide-react';
import { Separator } from './ui/separator';

const NISAB_GOLD_GRAMS = 85;
const NISAB_SILVER_GRAMS = 595;

export function ZakatCalculator() {
  // Set default prices, but expect the user to update them.
  const [goldPricePerGram, setGoldPricePerGram] = useState(7200);
  const [silverPricePerGram, setSilverPricePerGram] = useState(90);

  const [cash, setCash] = useState(0);
  const [goldInGrams, setGoldInGrams] = useState(0);
  const [silverInGrams, setSilverInGrams] = useState(0);
  const [businessAssets, setBusinessAssets] = useState(0);
  const [liabilities, setLiabilities] = useState(0);

  const [nisabInSilver, setNisabInSilver] = useState(0);
  const [totalAssets, setTotalAssets] = useState(0);
  const [netAssets, setNetAssets] = useState(0);
  const [zakatDue, setZakatDue] = useState(0);
  const [isEligible, setIsEligible] = useState(false);

  useEffect(() => {
    const goldValue = goldInGrams * goldPricePerGram;
    const silverValue = silverInGrams * silverPricePerGram;
    const currentNisab = NISAB_SILVER_GRAMS * silverPricePerGram;

    const currentTotalAssets = cash + goldValue + silverValue + businessAssets;
    const currentNetAssets = Math.max(0, currentTotalAssets - liabilities);
    const currentIsEligible = currentNetAssets >= currentNisab;
    const currentZakatDue = currentIsEligible ? currentNetAssets * 0.025 : 0;
    
    setNisabInSilver(currentNisab);
    setTotalAssets(currentTotalAssets);
    setNetAssets(currentNetAssets);
    setZakatDue(currentZakatDue);
    setIsEligible(currentIsEligible);

  }, [goldPricePerGram, silverPricePerGram, cash, goldInGrams, silverInGrams, businessAssets, liabilities]);


  const handleNumberChange = (setter: React.Dispatch<React.SetStateAction<number>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setter(isNaN(value) || value < 0 ? 0 : value);
  };


  return (
    <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="text-primary" />
                    Step 1: Update Market Prices
                </CardTitle>
                <CardDescription>
                    For an accurate calculation, please enter the current market price for 1 gram of gold and silver in your local currency.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="gold-price" className="flex items-center gap-2"><IndianRupeeIcon className="h-4 w-4" /> Gold Price per Gram</Label>
                    <Input id="gold-price" type="number" min="0" value={goldPricePerGram} onChange={handleNumberChange(setGoldPricePerGram)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="silver-price" className="flex items-center gap-2"><IndianRupeeIcon className="h-4 w-4" /> Silver Price per Gram</Label>
                    <Input id="silver-price" type="number" min="0" value={silverPricePerGram} onChange={handleNumberChange(setSilverPricePerGram)} />
                </div>
                <div className="md:col-span-2">
                    <Alert>
                        <Info className="h-4 w-4" />
                        <AlertTitle>What is Nisab?</AlertTitle>
                        <AlertDescription>
                            Nisab is the minimum wealth a Muslim must own for a year before Zakat is due. It is equivalent to 85g of gold or 595g of silver. Based on your prices, the Silver Nisab is currently calculated at <strong className='text-primary'>₹{nisabInSilver.toLocaleString('en-IN')}</strong>. Most scholars recommend the silver standard as it benefits more of the poor.
                        </AlertDescription>
                    </Alert>
                </div>
            </CardContent>
        </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step 2: Enter Your Zakatable Assets</CardTitle>
          <CardDescription>
            Enter the assets you have held for one full lunar year.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="gold">Gold you own (in grams)</Label>
            <Input id="gold" type="number" min="0" placeholder="e.g., 100" onChange={handleNumberChange(setGoldInGrams)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="silver">Silver you own (in grams)</Label>
            <Input id="silver" type="number" min="0" placeholder="e.g., 500" onChange={handleNumberChange(setSilverInGrams)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cash">Cash, Bank Balance, Stocks (in ₹)</Label>
            <Input id="cash" type="number" min="0" placeholder="e.g., 50000" onChange={handleNumberChange(setCash)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="business">Trade Goods, Inventory (in ₹)</Label>
            <Input id="business" type="number" min="0" placeholder="e.g., 500000" onChange={handleNumberChange(setBusinessAssets)} />
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Step 3: Enter Your Liabilities</CardTitle>
            <CardDescription>
                Enter your immediate debts and necessary expenses due around your Zakat date.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-2">
                <Label htmlFor="liabilities">Debts / Liabilities (in ₹)</Label>
                <Input id="liabilities" type="number" min="0" placeholder="e.g., 20000" onChange={handleNumberChange(setLiabilities)} />
            </div>
        </CardContent>
      </Card>

      <Card className="shadow-primary/20">
        <CardHeader>
          <CardTitle>Your Zakat Calculation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Assets:</span>
            <span className="font-bold">₹{totalAssets.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Liabilities:</span>
            <span className="font-bold text-destructive">- ₹{liabilities.toLocaleString('en-IN')}</span>
          </div>
          
          <Separator />

          <div className="flex justify-between text-lg">
            <span className="font-semibold">Net Zakatable Wealth:</span>
            <span className="font-bold text-primary">₹{netAssets.toLocaleString('en-IN')}</span>
          </div>
        </CardContent>
        <CardFooter>
            {isEligible ? (
                <Alert variant="default" className="w-full bg-green-500/10 border-green-500/40">
                    <Percent className="h-4 w-4 text-green-500" />
                    <AlertTitle className="text-green-500">Zakat Due (2.5%)</AlertTitle>
                    <AlertDescription className="text-2xl font-bold text-foreground">
                        ₹{zakatDue.toLocaleString('en-IN')}
                    </AlertDescription>
                </Alert>
            ) : (
                <Alert className="w-full">
                    <Info className="h-4 w-4" />
                    <AlertTitle>No Zakat Due</AlertTitle>
                    <AlertDescription>
                        Your net wealth is below the Nisab threshold of ₹{nisabInSilver.toLocaleString('en-IN')}.
                    </AlertDescription>
                </Alert>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
