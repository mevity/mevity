import React from 'react';
import { UnitedStatesFlagIcon, CanadaFlagIcon, UnitedKingdomFlagIcon, AustraliaFlagIcon, NewZealandFlagIcon } from '.';

type CountryFlagProps = {
  countryCode: string;
  className?: string;
};

const CountryFlag = ({ countryCode, className }: CountryFlagProps) => {
  switch (countryCode) {
    case 'us':
      return <UnitedStatesFlagIcon className={className} />;
    case 'ca':
      return <CanadaFlagIcon className={className} />;
    case 'gb':
      return <UnitedKingdomFlagIcon className={className} />;
    case 'au':
      return <AustraliaFlagIcon className={className} />;
    case 'nz':
      return <NewZealandFlagIcon className={className} />;
    default:
      return null;
  }
};

export default CountryFlag;
