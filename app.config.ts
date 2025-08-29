import { ExpoConfig, ConfigContext } from 'expo/config'

export default ({ config }: ConfigContext): ExpoConfig => ({
	...config,
	"name": "react-native-storybook",
	"slug": "react-native-storybook",
	"version": "1.0.0",
	"orientation": "portrait",
	"icon": "./assets/images/icon.png",
	"scheme": "reactnativestorybook",
	"userInterfaceStyle": "automatic",
	"newArchEnabled": true,
	"ios": {
		"supportsTablet": false
	},
	"android": {
		"adaptiveIcon": {
			"foregroundImage": "./assets/images/adaptive-icon.png",
			"backgroundColor": "#ffffff"
		},
		"edgeToEdgeEnabled": true
	},
	"plugins": [
		"expo-router",
		[
			"expo-splash-screen",
			{
				"image": "./assets/images/splash-icon.png",
				"imageWidth": 200,
				"resizeMode": "contain",
				"backgroundColor": "#ffffff"
			}
		]
	],
	"experiments": {
		"typedRoutes": true
	}
})
