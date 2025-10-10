class ApiError {
    public success: false = false
        constructor(
        public status: number,
        public message: string,
        public data: Object | undefined,
    ){}
}

export default ApiError