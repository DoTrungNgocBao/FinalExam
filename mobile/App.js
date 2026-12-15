
import React, { useState, useEffect, useCallback } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Image,
    ActivityIndicator,
    Modal,
    Platform,
    Alert
} from 'react-native';

import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';

import api, {
    BASE_URL,
    saveToken,
    getToken,
    removeToken,
    errorMessage
} from './services/api';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const BLUE = '#0284C7';
const NAVY = '#075985';

const money = value =>
    Number(value || 0).toLocaleString('vi-VN') + ' đ';

const dateTime = value =>
    value
        ? new Date(value).toLocaleString('vi-VN', {
            timeZone: 'Asia/Ho_Chi_Minh'
        })
        : '—';

const bookingLabels = {
    confirmed: 'Đã đặt vé',
    boarded: 'Đã lên xe',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
};

function notify(title, message) {
    if (Platform.OS === 'web') {
        window.alert(title + '\n' + message);
    } else {
        Alert.alert(title, message);
    }
}

function confirmAction(message, action) {
    if (Platform.OS === 'web') {
        if (window.confirm(message)) action();
    } else {
        Alert.alert('Xác nhận', message, [
            { text: 'Không', style: 'cancel' },
            { text: 'Đồng ý', onPress: action }
        ]);
    }
}

function vehicleImage(vehicle) {
    const images = {
        '79B-001.01': 'mini16.jpg',
        '79B-002.02': 'bus29.jpg',
        '79B-003.03': 'limousine.jpg',
        '79B-004.04': 'coach45.jpg'
    };

    return BASE_URL + '/images/' +
        (images[vehicle?.plateNumber] || 'mini16.jpg');
}

function Button({ title, onPress, danger, disabled }) {
    return (
        <TouchableOpacity
            disabled={disabled}
            onPress={onPress}
            style={[
                styles.button,
                danger && styles.dangerButton,
                disabled && { opacity: 0.5 }
            ]}
        >
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}

function Field({ label, ...props }) {
    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                placeholderTextColor="#94A3B8"
                style={styles.input}
                {...props}
            />
        </View>
    );
}

function Loading() {
    return (
        <View style={styles.center}>
            <ActivityIndicator size="large" color={BLUE} />
            <Text style={styles.muted}>Đang tải dữ liệu...</Text>
        </View>
    );
}

function Empty({ message }) {
    return (
        <View style={styles.card}>
            <Text style={styles.muted}>{message}</Text>
        </View>
    );
}

function Banner({ title, subtitle }) {
    return (
        <View style={styles.banner}>
            <Text style={styles.bannerTitle}>{title}</Text>
            <Text style={styles.bannerSubtitle}>{subtitle}</Text>
        </View>
    );
}

function useData(endpoint) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const reload = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.get(endpoint);
            setData(response.data.data || []);
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setLoading(false);
        }
    }, [endpoint]);

    useFocusEffect(useCallback(() => {
        reload();
    }, [reload]));

    return { data, loading, error, reload };
}

// ĐĂNG NHẬP VÀ ĐĂNG KÝ

function LoginScreen({ onLogin }) {
    const [register, setRegister] = useState(false);
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function submit() {
        if (!email.trim() || !password ||
            (register && !fullname.trim())) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        setLoading(true);
        setError('');

        try {
            if (register) {
                await api.post('/auth/register', {
                    fullname: fullname.trim(),
                    email: email.trim().toLowerCase(),
                    phone: phone.trim(),
                    password
                });

                setRegister(false);
                notify('Thành công', 'Đăng ký thành công. Hãy đăng nhập.');
                return;
            }

            const response = await api.post('/auth/login', {
                email: email.trim().toLowerCase(),
                password
            });

            const { token, user } = response.data;

            if (!['passenger', 'driver'].includes(user.role)) {
                setError('Tài khoản quản trị vui lòng sử dụng website.');
                return;
            }

            await saveToken(token);
            onLogin(user);

        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.loginContainer}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.loginBrand}>
                <Text style={{ fontSize: 65 }}>🚌</Text>
                <Text style={styles.brandTitle}>OCEAN EXPRESS</Text>
                <Text style={styles.bannerSubtitle}>
                    NHA TRANG · SHUTTLE SERVICE
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.heading}>
                    {register ? 'Đăng ký tài khoản' : 'Đăng nhập'}
                </Text>

                {register && (
                    <Field
                        label="Họ và tên"
                        value={fullname}
                        onChangeText={setFullname}
                    />
                )}

                <Field
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholder="Nhập email"
                />

                {register && (
                    <Field
                        label="Số điện thoại"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                    />
                )}

                <Field
                    label="Mật khẩu"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholder="Nhập mật khẩu"
                />

                {!!error && (
                    <Text style={styles.error}>{error}</Text>
                )}

                <Button
                    title={
                        loading
                            ? 'Đang xử lý...'
                            : register ? 'ĐĂNG KÝ' : 'ĐĂNG NHẬP'
                    }
                    onPress={submit}
                    disabled={loading}
                />

                <TouchableOpacity onPress={() => {
                    setRegister(!register);
                    setError('');
                }}>
                    <Text style={styles.link}>
                        {register
                            ? 'Đã có tài khoản? Đăng nhập'
                            : 'Chưa có tài khoản? Đăng ký ngay'}
                    </Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.footer}>
                Developed by Đỗ Trung Ngọc Bảo
            </Text>
        </ScrollView>
    );
}

// COMPONENT CHUYẾN XE

function TripCard({ trip, onPress }) {
    const available = Math.max(
        0,
        Number(trip.capacity || 0) -
        Number(trip.bookedSeats || 0)
    );

    return (
        <View style={styles.card}>
            <Image
                source={{ uri: vehicleImage(trip.vehicle) }}
                style={styles.busImage}
            />

            <Text style={styles.smallBlue}>
                {trip.route?.code || 'OCEAN EXPRESS'}
            </Text>

            <Text style={styles.heading}>
                {trip.route?.name || 'Chuyến xe'}
            </Text>

            <Text style={styles.info}>
                🚌 {trip.vehicle?.name}
            </Text>

            <Text style={styles.info}>
                👤 {trip.driver?.fullname}
            </Text>

            <Text style={styles.info}>
                Khởi hành: {dateTime(trip.departureTime)}
            </Text>

            <Text style={styles.info}>
                Đến nơi: {dateTime(trip.arrivalTime)}
            </Text>

            <View style={styles.row}>
                <Text style={styles.price}>{money(trip.price)}</Text>
                <Text style={styles.green}>
                    {available} ghế trống
                </Text>
            </View>

            <Button
                title={available > 0 ? 'Đặt vé ngay' : 'Hết ghế'}
                disabled={available <= 0}
                onPress={onPress}
            />
        </View>
    );
}

// TRANG CHỦ

function HomeScreen({ user, navigation }) {
    const { data, loading, error, reload } = useData('/trips');

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner
                title={'Xin chào, ' + user.fullname + '!'}
                subtitle="Ocean Express – Kết nối mọi hành trình"
            />

            <View style={styles.card}>
                <Text style={{ fontSize: 45 }}>🌊 🚌</Text>
                <Text style={styles.heading}>
                    Khám phá Nha Trang
                </Text>
                <Text style={styles.info}>
                    Đặt vé xe đưa đón nhanh chóng và thuận tiện.
                </Text>

                <Button
                    title="Tìm chuyến xe"
                    onPress={() => navigation.navigate('Chuyến xe')}
                />
            </View>

            <Text style={styles.heading}>Chuyến xe nổi bật</Text>

            {loading ? <Loading /> : error ? (
                <View style={styles.card}>
                    <Text style={styles.error}>{error}</Text>
                    <Button title="Thử lại" onPress={reload} />
                </View>
            ) : data.length === 0 ? (
                <Empty message="Hiện chưa có chuyến xe phù hợp." />
            ) : (
                data.slice(0, 3).map(trip => (
                    <TripCard
                        key={trip._id}
                        trip={trip}
                        onPress={() => navigation.navigate(
                            'Đặt vé',
                            { trip }
                        )}
                    />
                ))
            )}
        </ScrollView>
    );
}

// DANH SÁCH CHUYẾN XE

function TripsScreen({ navigation }) {
    const { data, loading, error, reload } = useData('/trips');
    const [search, setSearch] = useState('');

    const filtered = data.filter(trip =>
        [
            trip.route?.name,
            trip.route?.code,
            trip.vehicle?.name
        ].join(' ').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner
                title="Danh sách chuyến xe"
                subtitle="Chọn hành trình phù hợp với bạn"
            />

            <TextInput
                style={styles.input}
                value={search}
                onChangeText={setSearch}
                placeholder="Tìm tuyến đường, tên xe..."
            />

            <Button title="↻ Làm mới" onPress={reload} />

            {loading ? <Loading /> : error ? (
                <Empty message={error} />
            ) : filtered.length === 0 ? (
                <Empty message="Không tìm thấy chuyến xe." />
            ) : (
                filtered.map(trip => (
                    <TripCard
                        key={trip._id}
                        trip={trip}
                        onPress={() => navigation.navigate(
                            'Đặt vé',
                            { trip }
                        )}
                    />
                ))
            )}
        </ScrollView>
    );
}

// MÀN HÌNH ĐẶT VÉ

function BookingScreen({ route, navigation }) {
    const { trip } = route.params;

    const [stops, setStops] = useState([]);
    const [stopId, setStopId] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [note, setNote] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const available = Math.max(
        0,
        Number(trip.capacity) - Number(trip.bookedSeats)
    );

    useEffect(() => {
        loadStops();
    }, []);

    async function loadStops() {
        setLoading(true);
        setError('');

        try {
            const response = await api.get('/stops');

            const list = (response.data.data || []).filter(s =>
                String(s.route?._id || s.route) ===
                String(trip.route?._id || trip.route) &&
                s.active
            ).sort((a, b) => a.order - b.order);

            setStops(list);
            setStopId(list[0]?._id || '');

        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    async function book() {
        if (!stopId || quantity > available || quantity < 1) {
            notify('Thông báo', 'Thông tin đặt vé không hợp lệ.');
            return;
        }

        setSaving(true);

        try {
            await api.post('/bookings', {
                trip: trip._id,
                pickupStop: stopId,
                quantity,
                note: note.trim()
            });

            notify('Thành công', 'Bạn đã đặt vé thành công!');
            navigation.goBack();

        } catch (err) {
            notify('Lỗi', errorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner
                title="Đặt vé Ocean Express"
                subtitle={trip.route?.name || ''}
            />

            <View style={styles.card}>
                <Image
                    source={{ uri: vehicleImage(trip.vehicle) }}
                    style={styles.busImage}
                />

                <Text style={styles.heading}>{trip.vehicle?.name}</Text>
                <Text style={styles.info}>
                    Khởi hành: {dateTime(trip.departureTime)}
                </Text>

                <Text style={styles.heading}>Chọn điểm đón</Text>

                {loading ? <Loading /> : error ? (
                    <View>
                        <Text style={styles.error}>{error}</Text>
                        <Button title="Thử lại" onPress={loadStops} />
                    </View>
                ) : stops.length === 0 ? (
                    <Empty message="Tuyến này chưa có điểm đón." />
                ) : (
                    stops.map(stop => (
                        <TouchableOpacity
                            key={stop._id}
                            style={[
                                styles.option,
                                stopId === stop._id && styles.selected
                            ]}
                            onPress={() => setStopId(stop._id)}
                        >
                            <Text style={styles.label}>📍 {stop.name}</Text>
                            <Text style={styles.muted}>
                                {stop.address} · +{stop.offsetMinutes} phút
                            </Text>
                        </TouchableOpacity>
                    ))
                )}

                <Text style={styles.heading}>Số lượng ghế</Text>

                <View style={styles.row}>
                    <Button
                        title="−"
                        onPress={() => setQuantity(q => Math.max(1, q - 1))}
                    />

                    <Text style={styles.heading}>{quantity}</Text>

                    <Button
                        title="+"
                        disabled={quantity >= available}
                        onPress={() => setQuantity(q => q + 1)}
                    />
                </View>

                <Field
                    label="Ghi chú"
                    value={note}
                    onChangeText={setNote}
                    placeholder="Ghi chú cho tài xế..."
                />

                <Text style={styles.price}>
                    Tổng tiền: {money(quantity * trip.price)}
                </Text>

                <Button
                    title={saving ? 'Đang đặt vé...' : 'XÁC NHẬN ĐẶT VÉ'}
                    onPress={book}
                    disabled={saving || loading || !stopId || available < 1}
                />
            </View>
        </ScrollView>
    );
}

// COMPONENT VÉ ĐIỆN TỬ

function TicketCard({ booking, children }) {
    const trip = booking.trip;

    const pickupTime = trip?.departureTime
        ? new Date(
            new Date(trip.departureTime).getTime() +
            Number(booking.pickupStop?.offsetMinutes || 0) * 60000
        )
        : null;

    return (
        <View style={styles.ticket}>
            <View style={styles.ticketHeader}>
                <Text style={styles.bannerSubtitle}>OCEAN EXPRESS · E-TICKET</Text>
                <Text style={styles.ticketCode}>{booking.bookingCode}</Text>
            </View>

            <View style={{ padding: 18 }}>
                <Text style={styles.smallBlue}>
                    {bookingLabels[booking.status] || booking.status}
                </Text>

                <Text style={styles.heading}>{trip?.route?.name}</Text>
                <Text style={styles.info}>
                    👤 {booking.passenger?.fullname}
                </Text>
                <Text style={styles.info}>🚌 {trip?.vehicle?.name}</Text>
                <Text style={styles.info}>
                    Tài xế: {trip?.driver?.fullname}
                </Text>
                <Text style={styles.info}>
                    📍 {booking.pickupStop?.name}
                </Text>
                <Text style={styles.info}>
                    Giờ đón: {dateTime(pickupTime)}
                </Text>
                <Text style={styles.info}>
                    Ghi chú: {booking.note || 'Không có'}
                </Text>

                <View style={styles.divider} />

                <View style={styles.row}>
                    <Text style={styles.label}>{booking.quantity} ghế</Text>
                    <Text style={styles.price}>{money(booking.totalPrice)}</Text>
                </View>

                {children}
            </View>
        </View>
    );
}

// VÉ CỦA TÔI: XEM, SỬA, HỦY

function MyBookingsScreen() {
    const { data, loading, error, reload } = useData('/bookings');

    const [editing, setEditing] = useState(null);
    const [stops, setStops] = useState([]);
    const [stopId, setStopId] = useState('');
    const [note, setNote] = useState('');
    const [busy, setBusy] = useState(false);

    async function openEdit(booking) {
        setBusy(true);

        try {
            const response = await api.get('/stops');

            const list = (response.data.data || []).filter(s =>
                String(s.route?._id || s.route) ===
                String(booking.trip?.route?._id) &&
                s.active
            );

            setStops(list);
            setStopId(booking.pickupStop?._id || '');
            setNote(booking.note || '');
            setEditing(booking);

        } catch (err) {
            notify('Lỗi', errorMessage(err));
        } finally {
            setBusy(false);
        }
    }

    async function updateBooking() {
        if (!editing || !stopId) return;

        setBusy(true);

        try {
            await api.put('/bookings/' + editing._id, {
                pickupStop: stopId,
                note: note.trim()
            });

            setEditing(null);
            notify('Thành công', 'Đã cập nhật vé.');
            await reload();

        } catch (err) {
            notify('Lỗi', errorMessage(err));
        } finally {
            setBusy(false);
        }
    }

    function cancelBooking(booking) {
        confirmAction('Bạn có chắc muốn hủy vé này?', async () => {
            setBusy(true);

            try {
                await api.delete('/bookings/' + booking._id);
                notify('Thành công', 'Đã hủy vé.');
                await reload();
            } catch (err) {
                notify('Lỗi', errorMessage(err));
            } finally {
                setBusy(false);
            }
        });
    }

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content}>
                <Banner
                    title="Vé của tôi"
                    subtitle="Quản lý các hành trình đã đặt"
                />

                <Button title="↻ Làm mới" onPress={reload} />

                {loading ? <Loading /> : error ? (
                    <Empty message={error} />
                ) : data.length === 0 ? (
                    <Empty message="Bạn chưa có vé nào." />
                ) : (
                    data.map(booking => {
                        const editable =
                            booking.status === 'confirmed' &&
                            booking.trip?.status === 'scheduled' &&
                            new Date(booking.trip.departureTime) > new Date();

                        return (
                            <TicketCard key={booking._id} booking={booking}>
                                {editable && (
                                    <View>
                                        <Button
                                            title="Đổi điểm đón"
                                            disabled={busy}
                                            onPress={() => openEdit(booking)}
                                        />

                                        <Button
                                            title="Hủy vé"
                                            danger
                                            disabled={busy}
                                            onPress={() => cancelBooking(booking)}
                                        />
                                    </View>
                                )}
                            </TicketCard>
                        );
                    })
                )}
            </ScrollView>

            <Modal
                visible={!!editing}
                animationType="slide"
                onRequestClose={() => setEditing(null)}
            >
                <ScrollView
                    style={styles.screen}
                    contentContainerStyle={[styles.content, { paddingTop: 50 }]}
                >
                    <Banner
                        title="Cập nhật vé"
                        subtitle="Thay đổi điểm đón và ghi chú"
                    />

                    {stops.map(stop => (
                        <TouchableOpacity
                            key={stop._id}
                            style={[
                                styles.option,
                                stop._id === stopId && styles.selected
                            ]}
                            onPress={() => setStopId(stop._id)}
                        >
                            <Text style={styles.label}>{stop.name}</Text>
                        </TouchableOpacity>
                    ))}

                    <Field
                        label="Ghi chú"
                        value={note}
                        onChangeText={setNote}
                    />

                    <Button
                        title="Lưu thay đổi"
                        onPress={updateBooking}
                        disabled={busy || !stopId}
                    />

                    <Button
                        title="Quay lại"
                        onPress={() => setEditing(null)}
                    />
                </ScrollView>
            </Modal>
        </View>
    );
}

// MÀN HÌNH TÀI XẾ

function DriverScreen() {
    const { data, loading, error, reload } = useData('/bookings');
    const [busy, setBusy] = useState(false);

    function changeStatus(booking, action) {
        confirmAction(
            action === 'board'
                ? 'Xác nhận hành khách đã lên xe?'
                : 'Xác nhận hoàn thành vé?',
            async () => {
                setBusy(true);

                try {
                    await api.put(
                        '/bookings/' + booking._id + '/' + action
                    );

                    notify('Thành công', 'Đã cập nhật trạng thái vé.');
                    await reload();

                } catch (err) {
                    notify('Lỗi', errorMessage(err));
                } finally {
                    setBusy(false);
                }
            }
        );
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner
                title="Điều hành tài xế"
                subtitle="Danh sách hành khách của chuyến được phân công"
            />

            <Button title="↻ Làm mới" onPress={reload} />

            {loading ? <Loading /> : error ? (
                <Empty message={error} />
            ) : data.length === 0 ? (
                <Empty message="Chưa có hành khách." />
            ) : (
                data.map(booking => (
                    <TicketCard key={booking._id} booking={booking}>

                        {booking.status === 'confirmed' &&
                            ['scheduled', 'departed'].includes(
                                booking.trip?.status
                            ) && (
                                <Button
                                    title="Xác nhận lên xe"
                                    disabled={busy}
                                    onPress={() => changeStatus(booking, 'board')}
                                />
                            )}

                        {booking.status === 'boarded' &&
                            booking.trip?.status === 'departed' && (
                                <Button
                                    title="Hoàn thành vé"
                                    disabled={busy}
                                    onPress={() => changeStatus(booking, 'complete')}
                                />
                            )}

                    </TicketCard>
                ))
            )}
        </ScrollView>
    );
}

function DriverTripsScreen() {
    const { data, loading, error, reload } = useData('/trips');
    const [busy, setBusy] = useState(false);

    function changeTrip(trip, status) {
        confirmAction('Xác nhận cập nhật chuyến xe?', async () => {
            setBusy(true);
            try {
                await api.put('/trips/' + trip._id + '/status', { status });
                await reload();
            } catch (err) {
                notify('Lỗi', errorMessage(err));
            } finally {
                setBusy(false);
            }
        });
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner
                title="Chuyến xe của tôi"
                subtitle="Lịch trình được phân công"
            />

            <Button title="↻ Làm mới" onPress={reload} />

            {loading ? <Loading /> : error ? (
                <Empty message={error} />
            ) : data.length === 0 ? (
                <Empty message="Chưa được phân công chuyến xe." />
            ) : (
                data.map(trip => (
                    <View key={trip._id} style={styles.card}>
                        <Text style={styles.heading}>{trip.route?.name}</Text>
                        <Text style={styles.info}>{dateTime(trip.departureTime)}</Text>
                        <Text style={styles.info}>
                            {trip.vehicle?.name} · {trip.bookedSeats} ghế đã đặt
                        </Text>
                        <Text style={styles.smallBlue}>{trip.status}</Text>

                        {trip.status === 'scheduled' && (
                            <Button
                                title="Xác nhận khởi hành"
                                disabled={busy}
                                onPress={() => changeTrip(trip, 'departed')}
                            />
                        )}

                        {trip.status === 'departed' && (
                            <Button
                                title="Hoàn thành chuyến"
                                disabled={busy}
                                onPress={() => changeTrip(trip, 'completed')}
                            />
                        )}
                    </View>
                ))
            )}
        </ScrollView>
    );
}

// GPS: CHỈ LẤY VỊ TRÍ KHI NGƯỜI DÙNG YÊU CẦU

function GPSScreen() {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(false);

    async function locate() {
        setLoading(true);

        try {
            const permission =
                await Location.requestForegroundPermissionsAsync();

            if (permission.status !== 'granted') {
                notify('Thông báo', 'Bạn chưa cấp quyền vị trí.');
                return;
            }

            const result =
                await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced
                });

            setLocation(result.coords);

        } catch (err) {
            notify('Lỗi', 'Không thể lấy vị trí hiện tại.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner
                title="Vị trí hiện tại"
                subtitle="Kiểm tra vị trí của thiết bị"
            />

            <View style={styles.card}>
                <Text style={{ fontSize: 55, textAlign: 'center' }}>📍</Text>

                {location ? (
                    <View>
                        <Text style={styles.info}>
                            Vĩ độ: {location.latitude.toFixed(6)}
                        </Text>

                        <Text style={styles.info}>
                            Kinh độ: {location.longitude.toFixed(6)}
                        </Text>

                        <Text style={styles.info}>
                            Độ chính xác: {Math.round(location.accuracy || 0)} m
                        </Text>
                    </View>
                ) : (
                    <Text style={styles.muted}>Chưa lấy vị trí</Text>
                )}

                <Button
                    title={loading ? 'Đang lấy vị trí...' : 'Lấy vị trí GPS'}
                    onPress={locate}
                    disabled={loading}
                />

                <Text style={styles.muted}>
                    Vị trí chỉ hiển thị trên thiết bị, không gửi lên máy chủ.
                </Text>
            </View>
        </ScrollView>
    );
}

// TÀI KHOẢN

function ProfileScreen({ user, onLogout, onUpdate, navigation }) {
    const [fullname, setFullname] = useState(user.fullname || '');
    const [phone, setPhone] = useState(user.phone || '');
    const [busy, setBusy] = useState(false);

    async function updateProfile() {
        if (!fullname.trim()) {
            notify('Thông báo', 'Họ tên không được để trống.');
            return;
        }

        setBusy(true);

        try {
            await api.put('/auth/profile', {
                fullname: fullname.trim(),
                phone: phone.trim()
            });

            onUpdate({
                ...user,
                fullname: fullname.trim(),
                phone: phone.trim()
            });

            notify('Thành công', 'Đã cập nhật hồ sơ.');
        } catch (err) {
            notify('Lỗi', errorMessage(err));
        } finally {
            setBusy(false);
        }
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Banner title="Tài khoản" subtitle="Thông tin cá nhân" />

            <View style={styles.card}>
                <Text style={{ fontSize: 55, textAlign: 'center' }}>👤</Text>
                <Text style={[styles.heading, { textAlign: 'center' }]}>
                    {user.fullname}
                </Text>

                <Text style={styles.info}>Email: {user.email}</Text>

                <Text style={styles.info}>
                    Vai trò: {user.role === 'driver' ? 'Tài xế' : 'Hành khách'}
                </Text>

                <Field
                    label="Họ và tên"
                    value={fullname}
                    onChangeText={setFullname}
                />

                <Field
                    label="Điện thoại"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                />

                <Button
                    title="Cập nhật hồ sơ"
                    onPress={updateProfile}
                    disabled={busy}
                />

                <Button
                    title="📍 Kiểm tra GPS"
                    onPress={() => navigation.navigate('GPS')}
                />

                <Button
                    title="Đăng xuất"
                    danger
                    onPress={() => confirmAction(
                        'Bạn muốn đăng xuất?',
                        onLogout
                    )}
                />
            </View>

            <Text style={styles.footer}>
                OCEAN EXPRESS NHA TRANG
            </Text>

            <Text style={styles.footer}>
                Developed by Đỗ Trung Ngọc Bảo
            </Text>
        </ScrollView>
    );
}

// ĐIỀU HƯỚNG

function MainTabs({ user, onLogout, onUpdate }) {
    const isDriver = user.role === 'driver';

    const icons = {
        'Trang chủ': '🏠',
        'Chuyến xe': '🚌',
        'Vé của tôi': '🎫',
        'Hành khách': '👥',
        'Tài khoản': '👤'
    };

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerStyle: { backgroundColor: NAVY },
                headerTintColor: '#FFFFFF',
                tabBarActiveTintColor: BLUE,
                tabBarInactiveTintColor: '#64748B',
                tabBarIcon: () => (
                    <Text style={{ fontSize: 22 }}>
                        {icons[route.name] || '🚌'}
                    </Text>
                )
            })}
        >
            {isDriver ? (
                <>
                    <Tab.Screen
                        name="Chuyến xe"
                        component={DriverTripsScreen}
                    />
                    <Tab.Screen
                        name="Hành khách"
                        component={DriverScreen}
                    />
                </>
            ) : (
                <>
                    <Tab.Screen name="Trang chủ">
                        {props => <HomeScreen {...props} user={user} />}
                    </Tab.Screen>

                    <Tab.Screen
                        name="Chuyến xe"
                        component={TripsScreen}
                    />

                    <Tab.Screen
                        name="Vé của tôi"
                        component={MyBookingsScreen}
                    />
                </>
            )}

            <Tab.Screen name="Tài khoản">
                {props => (
                    <ProfileScreen
                        {...props}
                        user={user}
                        onLogout={onLogout}
                        onUpdate={onUpdate}
                    />
                )}
            </Tab.Screen>
        </Tab.Navigator>
    );
}

// APP CHÍNH

export default function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function restoreLogin() {
            try {
                const token = await getToken();

                if (token) {
                    const response = await api.get('/auth/profile');
                    const profile =
                        response.data.data ||
                        response.data.user;

                    if (profile &&
                        ['passenger', 'driver'].includes(profile.role)) {
                        setUser(profile);
                    } else {
                        await removeToken();
                    }
                }
            } catch (err) {
                await removeToken();
            } finally {
                setLoading(false);
            }
        }

        restoreLogin();
    }, []);

    async function logout() {
        await removeToken();
        setUser(null);
    }

    if (loading) {
        return (
            <SafeAreaProvider>
                <Loading />
            </SafeAreaProvider>
        );
    }

    return (
        <SafeAreaProvider>
            <StatusBar style="light" />

            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        headerStyle: { backgroundColor: NAVY },
                        headerTintColor: '#FFFFFF'
                    }}
                >
                    {!user ? (
                        <Stack.Screen
                            name="Đăng nhập"
                            options={{ headerShown: false }}
                        >
                            {() => <LoginScreen onLogin={setUser} />}
                        </Stack.Screen>
                    ) : (
                        <>
                            <Stack.Screen
                                name="Ocean Express"
                                options={{ headerShown: false }}
                            >
                                {() => (
                                    <MainTabs
                                        user={user}
                                        onLogout={logout}
                                        onUpdate={setUser}
                                    />
                                )}
                            </Stack.Screen>

                            <Stack.Screen
                                name="Đặt vé"
                                component={BookingScreen}
                            />

                            <Stack.Screen
                                name="GPS"
                                component={GPSScreen}
                            />
                        </>
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

// GIAO DIỆN

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F0F7FC'
    },
    content: {
        padding: 16,
        paddingBottom: 35
    },
    center: {
        flex: 1,
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F0F7FC'
    },
    loginContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 22,
        paddingTop: 60
    },
    loginBrand: {
        backgroundColor: NAVY,
        padding: 30,
        alignItems: 'center',
        borderRadius: 22,
        marginBottom: 20
    },
    brandTitle: {
        fontSize: 27,
        fontWeight: '900',
        color: '#FFFFFF',
        marginVertical: 12,
        textAlign: 'center'
    },
    banner: {
        backgroundColor: NAVY,
        borderRadius: 18,
        padding: 22,
        marginBottom: 18
    },
    bannerTitle: {
        color: '#FFFFFF',
        fontSize: 23,
        fontWeight: 'bold',
        marginBottom: 8
    },
    bannerSubtitle: {
        color: '#BAE6FD',
        fontSize: 13,
        lineHeight: 20
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E0F2FE'
    },
    heading: {
        color: NAVY,
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 10
    },
    field: {
        marginBottom: 12
    },
    label: {
        color: '#334155',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 7
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        padding: 14,
        fontSize: 15,
        color: '#1E293B',
        marginBottom: 8
    },
    button: {
        backgroundColor: BLUE,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 6
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold'
    },
    dangerButton: {
        backgroundColor: '#DC2626'
    },
    link: {
        textAlign: 'center',
        color: BLUE,
        marginTop: 16,
        fontWeight: '600'
    },
    info: {
        color: '#475569',
        fontSize: 14,
        lineHeight: 23,
        marginVertical: 3
    },
    muted: {
        color: '#64748B',
        fontSize: 13,
        lineHeight: 21,
        marginVertical: 8
    },
    error: {
        color: '#B91C1C',
        backgroundColor: '#FEE2E2',
        borderRadius: 8,
        padding: 12,
        marginVertical: 8
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
        marginVertical: 10
    },
    busImage: {
        width: '100%',
        height: 180,
        borderRadius: 12,
        backgroundColor: '#E0F2FE',
        marginBottom: 12
    },
    price: {
        color: NAVY,
        fontWeight: 'bold',
        fontSize: 22
    },
    smallBlue: {
        color: BLUE,
        fontWeight: 'bold',
        fontSize: 13,
        marginVertical: 5
    },
    green: {
        color: '#15803D',
        fontSize: 13,
        fontWeight: 'bold'
    },
    option: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        padding: 14,
        borderRadius: 10,
        marginBottom: 10
    },
    selected: {
        backgroundColor: '#E0F2FE',
        borderColor: BLUE,
        borderWidth: 2
    },
    ticket: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        overflow: 'hidden',
        marginBottom: 18,
        borderWidth: 1,
        borderColor: '#E0F2FE'
    },
    ticketHeader: {
        backgroundColor: NAVY,
        padding: 18
    },
    ticketCode: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 17,
        marginTop: 8
    },
    divider: {
        borderTopWidth: 1,
        borderColor: '#CBD5E1',
        borderStyle: 'dashed',
        marginVertical: 15
    },
    footer: {
        textAlign: 'center',
        color: '#64748B',
        fontSize: 12,
        marginVertical: 12
    }
});
