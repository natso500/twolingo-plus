package com.lingo.twostranger;

import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.*;
import java.util.function.Predicate;

// A browser may open an idle socket before issuing the actual GET.
final class LocalReturn {
    static String await(ServerSocket server, Predicate<String> matches, long millis) throws IOException {
        ArrayBlockingQueue<String> result=new ArrayBlockingQueue<>(1);
        ExecutorService readers=Executors.newFixedThreadPool(4);
        Semaphore slots=new Semaphore(4);
        server.setSoTimeout(200);
        long start=System.nanoTime();
        try {
            while(TimeUnit.NANOSECONDS.toMillis(System.nanoTime()-start)<millis){
                String path=result.poll();
                if(path!=null)return path;
                Socket socket;
                try{socket=server.accept();}catch(SocketTimeoutException idle){continue;}
                if(!slots.tryAcquire()){socket.close();continue;}
                readers.execute(()->{
                    try(Socket s=socket){
                        s.setSoTimeout(2500);
                        BufferedReader reader=new BufferedReader(new InputStreamReader(s.getInputStream(),StandardCharsets.US_ASCII));
                        String line=line(reader);
                        if(!line.startsWith("GET /auth/callback?") || !line.endsWith(" HTTP/1.1"))return;
                        String target=line.substring(4,line.length()-9);
                        boolean host=false;
                        for(int i=0;i<64;i++){
                            String header=line(reader);
                            if(header.isEmpty())break;
                            if(i==63)return;
                            if(header.equalsIgnoreCase("Host: 127.0.0.1:"+server.getLocalPort()))host=true;
                        }
                        if(!host || !matches.test(target))return;
                        byte[] body=("<!doctype html><html dir=rtl lang=ar><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>TwoLingo</title><body style='font:18px sans-serif;text-align:center;padding:40px'><h1>TwoLingo</h1>تم استلام الرد. ارجع إلى التطبيق لإكمال التحقق.</body></html>").getBytes(StandardCharsets.UTF_8);
                        try {
                            OutputStream out=s.getOutputStream();
                            out.write(("HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\nReferrer-Policy: no-referrer\r\nConnection: close\r\nContent-Length: "+body.length+"\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
                            out.write(body);out.flush();
                        }finally{result.offer(target);}
                    }catch(IOException|IllegalArgumentException ignored){
                        // A dropped or malformed connection must not end the pending login.
                    }finally{slots.release();}
                });
            }
            throw new IOException("انتهت مهلة الرجوع من المتصفح. ابدأ ربطًا جديدًا من التطبيق.");
        }finally{readers.shutdownNow();}
    }
    private static String line(Reader r)throws IOException{
        StringBuilder b=new StringBuilder();
        while(b.length()<16384){
            int c=r.read();
            if(c<0||Thread.currentThread().isInterrupted())throw new EOFException();
            if(c=='\n')return b.toString();
            if(c!='\r')b.append((char)c);
        }
        throw new IOException();
    }
}
