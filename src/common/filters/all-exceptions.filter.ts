import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import {Response} from 'express'

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost){

        const ctx = host.switchToHttp()
        const res = ctx.getRequest<Response>()

        const status = 
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR

        const message = 
            exception instanceof HttpException
                ? exception.getResponse()
                : "Internal Server Error"

        res.status(status)
            .json({
                status, 
                message, 
                success: false
            })
    }
}