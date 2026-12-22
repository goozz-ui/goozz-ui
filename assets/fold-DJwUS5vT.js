var e=`/** Text for matching: no accents, lower case, and Vietnamese đ as d. "Đơn hàng" is found by "don hang". */
export const fold = (text: string) => text.normalize("NFD").replace(/\\p{M}/gu, "").toLowerCase().replaceAll("đ", "d");
`;export{e as default};