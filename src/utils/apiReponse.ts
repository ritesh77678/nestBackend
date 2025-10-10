class ApiResponse {
    public success: boolean = true
    constructor(
        public status: number,
        public data: object,
        public message: string = "Task done successfully",
    ){}
}

export default ApiResponse