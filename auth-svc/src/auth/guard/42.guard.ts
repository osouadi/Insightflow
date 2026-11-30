import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class FortyTwoGuard extends AuthGuard('42') {
	async canActivate(context: ExecutionContext): Promise<boolean> {
		try {
			return (await super.canActivate(context)) as boolean;
		} catch {
			const res = context.switchToHttp().getResponse();
			res.redirect(`${process.env.FRONTEND_URL}/login?error=42`);
			return false;
		}
	}
}
