// Works out a company's first IFRS 18 year and the comparative year,
// from the month its financial year ends.
//
// The rule (IFRS Foundation, source S1/S2): IFRS 18 applies to annual
// periods BEGINNING ON OR AFTER 1 January 2027.
//
// So the first IFRS 18 year is the first 12-month year that starts on
// or after 1 January 2027. The comparative year is the 12 months before it.
// This assumes normal 12-month years and no early application.

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export type Period = {
  start: string; // e.g. "1 July 2027"
  end: string; // e.g. "30 June 2028"
};

export type IfrsDates = {
  firstYear: Period;
  comparativeYear: Period;
};

// Number of days in a month (month is 1–12). Handles leap years.
function lastDayOfMonth(year: number, month: number): number {
  // Day 0 of the next month is the last day of this month.
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// Builds a 12-month period that starts on the 1st of startMonth in startYear.
function makePeriod(startYear: number, startMonth: number): Period {
  // The year ends 11 months after it starts.
  const endMonthIndex = startMonth - 1 + 11; // counting from 0
  const endYear = startYear + Math.floor(endMonthIndex / 12);
  const endMonth = (endMonthIndex % 12) + 1;

  return {
    start: `1 ${monthNames[startMonth - 1]} ${startYear}`,
    end: `${lastDayOfMonth(endYear, endMonth)} ${monthNames[endMonth - 1]} ${endYear}`,
  };
}

// yearEndMonth: 1 = January ... 12 = December.
export function getIfrs18Dates(yearEndMonth: number): IfrsDates {
  // A year ending in month M starts on the 1st of the following month.
  const startMonth = (yearEndMonth % 12) + 1;

  // The earliest start allowed is 1 January 2027, and every month from
  // January to December 2027 is on or after that date, so the first
  // IFRS 18 year always starts in 2027.
  const firstYear = makePeriod(2027, startMonth);

  // The comparative year starts exactly one year earlier.
  const comparativeYear = makePeriod(2026, startMonth);

  return { firstYear, comparativeYear };
}
