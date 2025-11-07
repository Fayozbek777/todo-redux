import { apiSlice } from "../api/apiSlice";

export const DataSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getData: builder.query({
      query: () => ({
        url: "data",
      }),
      providesTags: ["Data"],
    }),
  }),
});

export const { useGetDataQuery } = DataSlice;
