import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        paddingHorizontal: 30,
    },
    header: {
        marginTop: 30,
        marginBottom: 30,
    },
    headerText: {
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 40,
        textDecorationLine: 'underline'
    },
    inputField: {
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 30,
        backgroundColor: '#e4e4e4',
        padding: 15
    },
    picker: {
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 30,
        backgroundColor: '#e4e4e4'
    },
    fieldText: {
        fontSize: 16,
        fontWeight: 'bold'
    }
})