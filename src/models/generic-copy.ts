export interface GenericCopy {
	skipLink: string;
	pageTitle: string;
	callPrompt: string;
	hoursSeparator: string;
	hoursClosedLabel: string;
	hours24Label: string;
	header: {
		navLabel: string;
		mobileNavLabel: string;
		openMenuLabel: string;
		closeMenuLabel: string;
		menuLabel: string;
		mainActionLabel: string;
	};
	form: {
		requiredLabel: string;
		invalidFieldMessage: string;
		honeypotLabel: string;
	};
	enquiryForm: {
		nameLabel: string;
		emailLabel: string;
		phoneLabel: string;
		forLabel: string;
		forOptions: string[];
		chooseLabel: string;
		topicLabel: string;
		topicOptions: string[];
		messageLabel: string;
		submitLabel: string;
		submittingLabel: string;
		successHeading: string;
		successMessage: string;
		sendAnotherLabel: string;
		errorMessage: string;
		phoneValidationHint: string;
	};
	blog: {
		backLabel: string;
		olderLabel: string;
		newerLabel: string;
		stepsLabel: string;
		allLabel: string;
		filtersLabel: string;
		tagsLabel: string;
		tagTitle: string;
		emptyText: string;
	};
	services: {
		backLabel: string;
		bookLabel: string;
		catalogName: string;
		previousLabel: string;
		nextLabel: string;
		stepsLabel: string;
	};
	listLabels: {
		menuActions: string;
	};
	footer: {
		signOff: string;
		signOffLang: string;
		signOffHandwriting: string;
		navLabel: string;
	};
	footerSocial: {
		facebookLabel: string;
		xLabel: string;
		instagramLabel: string;
		pinterestLabel: string;
		youtubeLabel: string;
	};
	reviewCard: {
		ratingOutOfLabel: string;
		ratingReviewsLabel: string;
		credit: string;
	};
	noticeLabel: string;
	opensInNewTabLabel: string;
	visit: {
		addressHeading: string;
		hoursHeading: string;
		directionsLabel: string;
		callLabel: string;
		emailLabel: string;
	};
}
