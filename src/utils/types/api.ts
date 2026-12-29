// Bentuk respons chakra-be (Chakra.Application/Common/Response.cs & PaginatedRequest.cs)

export type ApiResponse<T> = {
  status: "success";
  code: number;
  message: string;
  data: T;
};

export type ValidationError = {
  field: string;
  message: string;
};

export type ApiErrorResponse = {
  status: "error";
  code: number;
  message: string;
  errors?: ValidationError[] | null;
};

export type PaginatedResult<T> = {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

/** Query string paginasi Gridify: ?page=1&size=20&filters=status=Active&sort=createdAt desc */
export type PaginationParams = {
  page?: number;
  size?: number;
  filters?: string;
  sort?: string;
};
