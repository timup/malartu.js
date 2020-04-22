import { helper } from "@ember/component/helper";

// Cell Helper
export function periodHelper(params, hash) {
  var period = hash.period;
  if (period == "yesterday") {
    return "Yesterday";
  } else if (period == "this_week") {
    return "This Week";
  } else if (period == "month_to_date") {
    return "Month to Date";
  } else if (period == "quarter_to_date") {
    return "Quarter to Date";
  } else if (period == "quarter_to_last_month") {
    return "Quarter to last Month";
  } else if (period == "year_to_date") {
    return "Year to Date";
  } else if (period == "last_week") {
    return "Prior Week";
  } else if (period == "last_month") {
    return "Prior Month";
  } else if (period == "last_2_months") {
    return "Last 2 Months";
  } else if (period == "last_3_months") {
    return "Last 3 Months";
  } else if (period == "last_6_months") {
    return "Last 6 Months";
  } else if (period == "last_12_months") {
    return "Last 12 Months";
  } else if (period == "ttm") {
    return "TTM";
  } else if (period == "last_quarter") {
    return "Prior Quarter";
  } else if (period == "last_year") {
    return "Prior Year";
  } else if (period == "last_30_days") {
    return "Last 30 Days";
  } else if (period == "last_60_days") {
    return "Last 60 Days";
  } else if (period == "last_90_days") {
    return "Last 90 Days";
  } else if (period == "last_3_years") {
    return "Last 3 Years";
  } else if (period == "last_5_years") {
    return "Last 5 Years";
  } else if (period == "year_to_last_month") {
    return "Year to last Month";
  } else if (period.includes(",")) {
    period = period.split(",");
    return period[0] + " - " + period[1];
  }
}

export default helper(periodHelper);
