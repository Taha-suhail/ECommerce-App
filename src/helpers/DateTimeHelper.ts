import moment from "moment";
interface propDate {
  seconds: string;
}
export const properDataFormat = (date: propDate): string => {
  const newDate = new Date(Number(date.seconds) * 1000);
  return moment(newDate).format("MMMM Do, hh:mm A");
};
