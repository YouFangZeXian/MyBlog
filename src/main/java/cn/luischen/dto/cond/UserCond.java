package cn.luischen.dto.cond;

import cn.luischen.utils.TaleUtils;
import lombok.Data;

/**
 * 用户查找条件
 * 
 */
@Data
public class UserCond {
    private String username;
    private String password;

}