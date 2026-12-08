# iOS builds

The `Build Mobile App` workflow creates an iOS Simulator `.app` archive on
pushes to `main` that change `mobile-app/`, and when dispatched manually.
Download `parroquia-app-ios-simulator.zip` from the workflow run or the
`latest-build` release. It is for the iOS Simulator only and cannot be
installed on a physical iPhone.

To try it, unzip the archive, boot an iOS Simulator, then install and launch
the app with its bundle identifier:

```sh
xcrun simctl install booted path/to/ParroquiaLaVid.app
xcrun simctl launch booted com.jbelborja.parro
```

For Firebase push notifications, add the iOS Firebase configuration plist as
the `GOOGLE_SERVICE_INFO_PLIST` Actions secret. Without it, the app still
builds for the simulator and can browse content, but Firebase notifications
are unavailable and subscription attempts show an error.

A build installable on physical iPhones or suitable for App Store distribution
also requires Apple Developer signing credentials and provisioning; this
workflow does not produce a signed iPhone IPA.
