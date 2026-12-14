package com.lingo.twostranger;
import java.net.*;
import java.io.*;
import java.util.concurrent.*;
public class LocalReturnTest {
    static Socket send(int port,String path)throws Exception{
        Socket s=new Socket("127.0.0.1",port);
        s.setSoTimeout(2000);
        s.getOutputStream().write(("GET "+path+" HTTP/1.1\r\nHost: 127.0.0.1:"+port+"\r\n\r\n").getBytes("US-ASCII"));
        return s;
    }
    public static void main(String[] args)throws Exception{
        try(ServerSocket server=new ServerSocket(0,8,InetAddress.getByName("127.0.0.1"))){
            int port=server.getLocalPort();
            String path="/auth/callback?state=ok&code=test";
            FutureTask<String> answer=new FutureTask<>(()->LocalReturn.await(server,path::equals,12000));
            new Thread(answer).start();
            try(Socket idle=new Socket("127.0.0.1",port)){
                Thread.sleep(5300);
                try(Socket bad=send(port,"/auth/callback?state=wrong")){assert bad.getInputStream().read()==-1;}
                try(Socket another=new Socket("127.0.0.1",port);Socket good=send(port,path)){
                    assert new BufferedReader(new InputStreamReader(good.getInputStream())).readLine().startsWith("HTTP/1.1 200");
                    assert path.equals(answer.get(1,TimeUnit.SECONDS));
                }
            }
            System.out.println("PASS idle timeout, invalid state filtering, parallel browser sockets and successful return");
        }
    }
}
