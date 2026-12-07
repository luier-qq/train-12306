package com.jiawa.train.member.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;

@Aspect
@Component
public class LogAspect {

    private static final Logger LOG =
            LoggerFactory.getLogger(LogAspect.class);

    /**
     * 定义切点：拦截 Controller 中的所有公共方法
     */
    @Pointcut("execution(public * com.jiawa..*Controller.*(..))")
    public void controllerPointcut() {
    }

    /**
     * Controller 方法执行前记录日志
     */
    @Before("controllerPointcut()")
    public void doBefore(JoinPoint joinPoint) {
        Object[] args = joinPoint.getArgs();

        String params = Arrays.stream(args)
                .filter(arg -> !(arg instanceof MultipartFile))
                .map(String::valueOf)
                .reduce((a, b) -> a + ", " + b)
                .orElse("");

        LOG.info(
                "请求方法：{}.{}，参数：{}",
                joinPoint.getTarget().getClass().getSimpleName(),
                joinPoint.getSignature().getName(),
                params
        );
    }
}