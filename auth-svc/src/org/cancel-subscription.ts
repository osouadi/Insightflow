import { HttpException, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { BillingIdentity, BillingService } from './billing.service';

export async function cancelOrgSubscription(billing: BillingService, identity: BillingIdentity): Promise<void> {
	try {
		await billing.deleteSubscription(identity);
	} catch (error: any) {
		if (error instanceof NotFoundException) { return; }
		if (error?.code === 'resource_missing') { return; }
		if (error instanceof HttpException) { throw error; }
		throw new ServiceUnavailableException('Could not cancel the subscription, try again');
	}
}
