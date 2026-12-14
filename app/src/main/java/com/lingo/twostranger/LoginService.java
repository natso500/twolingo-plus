package com.lingo.twostranger;
import android.app.*;
import android.content.Intent;
import android.os.*;

public final class LoginService extends Service {
    private final Handler timer=new Handler(Looper.getMainLooper());
    @Override public IBinder onBind(Intent i){return null;}
    @Override public int onStartCommand(Intent i,int flags,int id){
        NotificationManager manager=getSystemService(NotificationManager.class);
        manager.createNotificationChannel(new NotificationChannel("login","ربط الحساب",NotificationManager.IMPORTANCE_LOW));
        Intent back=new Intent(this,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP|Intent.FLAG_ACTIVITY_CLEAR_TOP);
        Notification n=new Notification.Builder(this,"login")
            .setSmallIcon(android.R.drawable.ic_lock_idle_lock)
            .setContentTitle("TwoLingo").setContentText("بانتظار إتمام ربط الحساب في المتصفح")
            .setContentIntent(PendingIntent.getActivity(this,0,back,PendingIntent.FLAG_IMMUTABLE))
            .setOngoing(true).build();
        startForeground(12,n);
        timer.postDelayed(()->stopSelf(id),165000);
        return START_NOT_STICKY;
    }
    @Override public void onTimeout(int id){stopSelf(id);}
    @Override public void onDestroy(){timer.removeCallbacksAndMessages(null);super.onDestroy();}
}
