"use client";
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export const useReferralCode = () => {
  const [referralCode, setReferralCode] = useState<string>('');
  const searchParams = useSearchParams();

  useEffect(() => {
    // URL dan ref_code ni o'qish
    const refCodeFromUrl = searchParams.get('ref_code');
    
    if (refCodeFromUrl) {
      // localStorage ga saqlash
      localStorage.setItem('referral_code', refCodeFromUrl);
      setReferralCode(refCodeFromUrl);
    } else {
      // localStorage dan o'qish
      const storedCode = localStorage.getItem('referral_code');
      if (storedCode) {
        setReferralCode(storedCode);
      }
    }
  }, [searchParams]);

  const clearReferralCode = () => {
    localStorage.removeItem('referral_code');
    setReferralCode('');
  };

  return { referralCode, clearReferralCode };
};
